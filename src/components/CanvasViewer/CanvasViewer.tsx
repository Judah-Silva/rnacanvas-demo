'use client'

import { Canvas, CustomEventProps, Events, getMotif, MotifProps } from "@judah-silva/rnacanvas"
import { useEffect, useState } from "react"

interface ViewerProps {
  files: FileList | null,
}

async function getAllMotifs(files: FileList): Promise<MotifProps[]> {
  return Promise.all(Array.from(files).map(async (file) => {
    const text = await file.text();
    return {
      motif: await getMotif(file.name, JSON.parse(text)),
      locked: false
    } as MotifProps;
  }))
}

export default function CanvasViewer({ files }: ViewerProps) {
  const [motifProps, setMotifProps] = useState<MotifProps[]>([]);
  
  useEffect(() => {
    if (files && files.length > 0) {
      getAllMotifs(files).then(setMotifProps);
    }
  }, [files])

  return (
    <div style={{ display: (files?.length !== 0 && motifProps.length !== 0) ? 'block' : 'none' }}>
    {/* { (files?.length !== 0 && motifProps.length !== 0) && ( */}
      <Canvas
        motifProps={motifProps}
        rendererWidth={1920}
        rendererHeight={900}
        showRMSD={false}
        customEventProps={[
          {
            eventType: Events.EventType.POINTER_DOWN,
            callback: (e: Events.PointerEvent) => {
              if (e.type !== Events.EventType.POINTER_DOWN) return;
  
              console.log("Pointer down at: ", e.position);
              console.log("Residue on click: ", e.pickedResidue)
            },
          } as CustomEventProps<Events.PointerEvent>,
          {
            eventType: Events.EventType.OBJECT_SELECTED,
            callback: (e: Events.SelectionEvent) => {
              if (e.type !== Events.EventType.OBJECT_SELECTED) return;

              const { residue } = e;
              if (!residue) return;

              residue.colorResidue('#00FFFF', true);
            },
          } as CustomEventProps<Events.SelectionEvent>
        ]}
      />
    {/* )} */}
    </div>
  )
}