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
    selected: true,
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
        selected: true,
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
    <main className="mx-auto my-4 min-h-[calc(100vh-2rem)] w-full max-w-2xl rounded-xl bg-white p-4 sm:my-6 sm:p-6">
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
            className="min-w-0 flex-1 rounded border-0 px-2 py-1 text-base font-semibold text-zinc-800 outline-none focus:bg-zinc-100"
          />
        ) : (
          <h1
            onDoubleClick={() => setIsEditingMainTitle(true)}
            className="min-w-0 flex-1 truncate rounded px-2 py-1 text-base font-semibold text-zinc-800"
            title="Double click to edit"
          >
            {mainTitle}
          </h1>
        )}
      </header>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 px-2 text-sm text-zinc-700">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showSelectors}
              onChange={(event) => handleAllSelectionChange(event.currentTarget.checked)}
              aria-label="Selection mode"
              className="h-4 w-4 accent-zinc-600"
            />
            <span>Selection</span>
          </label>

          <button
            type="button"
            onClick={handleAddSlider}
            aria-label="Add slider"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-transparent text-zinc-800 hover:bg-zinc-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {showSelectors && selectedCount > 0 ? (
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
        ) : null}

        {fakeSliders.map((slider) => (
          <SliderCard
            key={slider.id}
            id={slider.id}
            title={slider.title}
            value={slider.displayValue}
            showSelector={showSelectors}
            selected={slider.selected}
            onSelectedChange={(selected) => handleFakeSelectionChange(slider.id, selected)}
            onChange={(nextValue) => handleFakeDrag(slider.id, nextValue)}
            onTitleChange={(nextTitle) => handleTitleChange(slider.id, nextTitle)}
          />
        ))}

        {fakeSliders.length === 0 ? (
          <p className="rounded bg-zinc-50 p-4 text-sm text-zinc-600">
            Aucun fake slider. Clique sur `Add slider`.
          </p>
        ) : null}

        <SliderCard
          id="master-slider"
          title={masterTitle}
          value={masterValue}
          isMaster
          onChange={handleMasterChange}
          onTitleChange={(nextTitle) => setMasterTitle(nextTitle.slice(0, 48))}
        />

        {deleteUndo ? (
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
        ) : null}
      </div>
    </main>
  );
}
