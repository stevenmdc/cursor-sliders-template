"use client";

import { Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SliderCard } from "@/components/slider-card";
import {
  DEFAULT_FAKE_SLIDERS,
  DEFAULT_MASTER_TITLE,
  DEFAULT_MASTER_VALUE,
} from "@/lib/slider-constants";
import { clampPercent, computeFakeSliderValue } from "@/lib/slider-logic";

type FakeSliderState = {
  id: string;
  title: string;
  baseValue: number;
  displayValue: number;
  selected: boolean;
};

type DeleteUndoState = {
  count: number;
  previous: FakeSliderState[];
};

function createInitialFakeSliders(masterValue: number): FakeSliderState[] {
  return DEFAULT_FAKE_SLIDERS.map((slider, index) => ({
    id: `fake-${index + 1}`,
    title: slider.title,
    baseValue: slider.baseValue,
    displayValue: computeFakeSliderValue(slider.baseValue, masterValue),
    selected: false,
  }));
}

export function BenchmarkDashboard() {
  const [mainTitle, setMainTitle] = useState<string>("LLM Benchmark (Simple)");
  const [isEditingMainTitle, setIsEditingMainTitle] = useState<boolean>(false);
  const [masterTitle, setMasterTitle] = useState<string>(DEFAULT_MASTER_TITLE);
  const [masterValue, setMasterValue] = useState<number>(DEFAULT_MASTER_VALUE);
  const [fakeSliders, setFakeSliders] = useState<FakeSliderState[]>(() =>
    createInitialFakeSliders(DEFAULT_MASTER_VALUE),
  );
  const [nextSliderId, setNextSliderId] = useState<number>(DEFAULT_FAKE_SLIDERS.length + 1);
  const [deleteUndo, setDeleteUndo] = useState<DeleteUndoState | null>(null);
  const [showSelectors, setShowSelectors] = useState<boolean>(false);
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectedCount = fakeSliders.filter((slider) => slider.selected).length;
  const allSelected = showSelectors && fakeSliders.length > 0 && selectedCount === fakeSliders.length;

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) {
        clearTimeout(undoTimerRef.current);
      }
    };
  }, []);

  function handleMasterChange(nextValue: number) {
    const safeValue = clampPercent(nextValue);
    setMasterValue(safeValue);
    setFakeSliders((prev) =>
      prev.map((slider) => ({
        ...slider,
        displayValue: computeFakeSliderValue(slider.baseValue, safeValue),
      })),
    );
  }

  function handleFakeDrag(id: string, nextValue: number) {
    const safeValue = clampPercent(nextValue);
    setFakeSliders((prev) =>
      prev.map((slider) =>
        slider.id === id
          ? {
              ...slider,
              baseValue: safeValue,
              displayValue: safeValue,
            }
          : slider,
      ),
    );
  }

  function handleAddSlider() {
    const id = `fake-${nextSliderId}`;
    const baseValue = 70;

    setFakeSliders((prev) => [
      ...prev,
      {
        id,
        title: `Metric ${prev.length + 1}`,
        baseValue,
        displayValue: baseValue,
        selected: showSelectors,
      },
    ]);
    setNextSliderId((prev) => prev + 1);
  }

  function handleTitleChange(id: string, nextTitle: string) {
    const safeTitle = nextTitle.slice(0, 48);
    setFakeSliders((prev) =>
      prev.map((slider) => (slider.id === id ? { ...slider, title: safeTitle } : slider)),
    );
  }

  function handleFakeSelectionChange(id: string, selected: boolean) {
    setFakeSliders((prev) =>
      prev.map((slider) => (slider.id === id ? { ...slider, selected } : slider)),
    );
  }

  function handleAllSelectionChange(checked: boolean) {
    if (checked) {
      setShowSelectors(true);
      setFakeSliders((prev) => prev.map((slider) => ({ ...slider, selected: true })));
      return;
    }

    setShowSelectors(false);
    setFakeSliders((prev) => prev.map((slider) => ({ ...slider, selected: false })));
  }

  function clearUndoTimer() {
    if (undoTimerRef.current) {
      clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  }

  function handleDeleteSelected() {
    if (selectedCount === 0) {
      return;
    }

    setFakeSliders((prev) => {
      const next = prev.filter((slider) => !slider.selected);
      setDeleteUndo({
        count: prev.length - next.length,
        previous: prev,
      });
      return next;
    });

    clearUndoTimer();
    undoTimerRef.current = setTimeout(() => {
      setDeleteUndo(null);
      undoTimerRef.current = null;
    }, 5000);
  }

  function handleUndoDelete() {
    if (!deleteUndo) {
      return;
    }

    setFakeSliders(deleteUndo.previous);
    setDeleteUndo(null);
    clearUndoTimer();
  }

  return (
    <main className="mx-auto my-4 flex h-[calc(100vh-2rem)] max-h-[760px] w-full max-w-2xl flex-col rounded-xl bg-white p-4 sm:my-6 sm:p-8">
      <header className="mb-4 flex items-center gap-3">
        {isEditingMainTitle ? (
          <input
            type="text"
            value={mainTitle}
            autoFocus
            onChange={(event) => setMainTitle(event.currentTarget.value.slice(0, 64))}
            onBlur={() => setIsEditingMainTitle(false)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === "Escape") {
                setIsEditingMainTitle(false);
              }
            }}
            className="min-w-0 flex-1 rounded border-0 px-2 py-1 text-xl font-semibold text-zinc-800 outline-none focus:bg-zinc-100 sm:text-2xl"
          />
        ) : (
          <h1
            onClick={() => setIsEditingMainTitle(true)}
            className="min-w-0 flex-1 truncate rounded px-2 py-1 text-xl font-semibold text-zinc-800 sm:text-2xl"
            title="Click to edit"
          >
            {mainTitle}
          </h1>
        )}
        <button
          type="button"
          onClick={handleAddSlider}
          aria-label="Add slider"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-transparent text-zinc-800 hover:bg-zinc-100"
        >
          <Plus className="h-4 w-4" />
        </button>
      </header>

      <div className="relative min-h-0 flex-1 space-y-3 overflow-y-auto">
        <div className="pointer-events-none absolute left-0 top-0 z-10 flex w-8 justify-center">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(event) => handleAllSelectionChange(event.currentTarget.checked)}
            aria-label="Select all sliders"
            className={`pointer-events-auto h-4 w-4 accent-zinc-600 transition-opacity ${
              allSelected ? "opacity-100" : "opacity-5"
            }`}
          />
        </div>

        {showSelectors && selectedCount > 0 ? (
          <div className="grid grid-cols-[2rem_minmax(0,1fr)_2rem] gap-2">
            <div />
            <div className="flex items-center justify-between rounded bg-zinc-50 px-3 py-2 text-sm text-zinc-700">
              <span>{selectedCount} selected</span>
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-zinc-700 hover:bg-zinc-200"
              >
                <Trash2 className="h-4 w-4" />
                Delete selected
              </button>
            </div>
            <div />
          </div>
        ) : null}

        {fakeSliders.map((slider) => (
          <div
            key={slider.id}
            className="grid grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-2"
          >
            <div className="flex items-center justify-center">
              {showSelectors ? (
                <input
                  type="checkbox"
                  checked={slider.selected}
                  onChange={(event) => handleFakeSelectionChange(slider.id, event.currentTarget.checked)}
                  aria-label={`Select ${slider.title}`}
                  className="h-4 w-4 accent-zinc-600"
                />
              ) : null}
            </div>
            <SliderCard
              id={slider.id}
              title={slider.title}
              value={slider.displayValue}
              onChange={(nextValue) => handleFakeDrag(slider.id, nextValue)}
              onTitleChange={(nextTitle) => handleTitleChange(slider.id, nextTitle)}
            />
            <div />
          </div>
        ))}

        {fakeSliders.length === 0 ? (
          <div className="grid grid-cols-[2rem_minmax(0,1fr)_2rem] gap-2">
            <div />
            <p className="rounded bg-zinc-50 p-4 text-sm text-zinc-600">
              Aucun fake slider. Clique sur `Add slider`.
            </p>
            <div />
          </div>
        ) : null}

        <div className="grid grid-cols-[2rem_minmax(0,1fr)_2rem] gap-2">
          <div />
          <SliderCard
            id="master-slider"
            title={masterTitle}
            value={masterValue}
            isMaster
            onChange={handleMasterChange}
            onTitleChange={(nextTitle) => setMasterTitle(nextTitle.slice(0, 48))}
          />
          <div />
        </div>

        {deleteUndo ? (
          <div className="grid grid-cols-[2rem_minmax(0,1fr)_2rem] gap-2">
            <div />
            <div className="flex items-center justify-between rounded bg-zinc-100 px-3 py-2 text-sm text-zinc-700">
              <span>{deleteUndo.count} slider(s) deleted</span>
              <button
                type="button"
                onClick={handleUndoDelete}
                className="rounded px-2 py-1 font-medium hover:bg-zinc-200"
              >
                Undo
              </button>
            </div>
            <div />
          </div>
        ) : null}
      </div>
    </main>
  );
}
