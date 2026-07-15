'use client';

import { useEffect, useRef } from 'react';
import type { Map as LeafletMap } from 'leaflet';

type LeafletModule = typeof import('leaflet');
type HeatPoint = [number, number, number];

const coverageAreas = [
  {
    area: 'Office streets',
    partners: 28,
    impressions: '28K',
    heat: 0.95,
    coordinates: [17.4435, 78.3772] as [number, number],
  },
  {
    area: 'College belt',
    partners: 24,
    impressions: '24K',
    heat: 0.84,
    coordinates: [17.4126, 78.4483] as [number, number],
  },
  {
    area: 'Cinema roads',
    partners: 18,
    impressions: '18K',
    heat: 0.66,
    coordinates: [17.3847, 78.4867] as [number, number],
  },
  {
    area: 'High street',
    partners: 16,
    impressions: '16K',
    heat: 0.58,
    coordinates: [17.4239, 78.3478] as [number, number],
  },
  {
    area: 'Transit corners',
    partners: 14,
    impressions: '14K',
    heat: 0.5,
    coordinates: [17.4368, 78.5037] as [number, number],
  },
];

function createHeatLayer(L: LeafletModule, heatPoints: HeatPoint[]) {
  return new (L.Layer.extend({
    onAdd(map: LeafletMap) {
      this._map = map;
      this._canvas = L.DomUtil.create(
        'canvas',
        'coverage-heat-layer leaflet-layer',
      ) as HTMLCanvasElement;

      map.getPanes().overlayPane.appendChild(this._canvas);
      map.on('moveend zoomend resize', this._reset, this);
      this._reset();
    },
    onRemove(map: LeafletMap) {
      this._canvas.remove();
      map.off('moveend zoomend resize', this._reset, this);
    },
    _reset() {
      const size = this._map.getSize();
      const topLeft = this._map.containerPointToLayerPoint([0, 0]);

      L.DomUtil.setPosition(this._canvas, topLeft);
      this._canvas.width = size.x;
      this._canvas.height = size.y;
      this._draw();
    },
    _draw() {
      const context = this._canvas.getContext('2d');
      if (!context) return;

      context.clearRect(0, 0, this._canvas.width, this._canvas.height);
      context.globalCompositeOperation = 'source-over';

      heatPoints.forEach(([lat, lng, heat]) => {
        const point = this._map.latLngToContainerPoint([lat, lng]);
        const radius = 54 + heat * 58;
        const gradient = context.createRadialGradient(
          point.x,
          point.y,
          0,
          point.x,
          point.y,
          radius,
        );

        gradient.addColorStop(0, `rgba(255, 45, 45, ${0.54 * heat})`);
        gradient.addColorStop(0.34, `rgba(255, 159, 28, ${0.36 * heat})`);
        gradient.addColorStop(0.56, `rgba(229, 247, 74, ${0.26 * heat})`);
        gradient.addColorStop(0.76, `rgba(46, 231, 209, ${0.2 * heat})`);
        gradient.addColorStop(1, 'rgba(45, 108, 255, 0)');

        context.fillStyle = gradient;
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, Math.PI * 2);
        context.fill();
      });
    },
  }))();
}

export function CoverageMap() {
  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const totalPartners = coverageAreas.reduce(
    (sum, area) => sum + area.partners,
    0,
  );

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) return;

    let cancelled = false;

    async function renderMap() {
      const L = await import('leaflet');
      if (!mapNodeRef.current || cancelled) return;

      const map = L.map(mapNodeRef.current, {
        attributionControl: false,
        center: [17.416, 78.43],
        dragging: true,
        scrollWheelZoom: false,
        touchZoom: true,
        zoom: 12,
        zoomControl: false,
      });

      mapRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);

      const heatPoints = coverageAreas.flatMap((area) => {
        const [lat, lng] = area.coordinates;

        return [
          [lat, lng, area.heat],
          [lat + 0.009, lng + 0.008, area.heat * 0.48],
          [lat - 0.008, lng - 0.007, area.heat * 0.42],
          [lat + 0.005, lng - 0.011, area.heat * 0.34],
        ] as [number, number, number][];
      });

      createHeatLayer(L, heatPoints).addTo(map);

      coverageAreas.forEach((area) => {
        L.circleMarker(area.coordinates, {
          color: 'rgba(15, 23, 42, 0.18)',
          fillColor: '#ffffff',
          fillOpacity: 0.84,
          radius: 21,
          weight: 1,
        })
          .bindPopup(
            `<strong>${area.area}</strong><br>${area.impressions} 10-day impressions<br>${area.partners} partners`,
          )
          .addTo(map);

        L.marker(area.coordinates, {
          icon: L.divIcon({
            className: 'coverage-map-label',
            html: `<span>${area.impressions}</span>`,
            iconAnchor: [28, 15],
            iconSize: [56, 30],
          }),
          interactive: false,
        }).addTo(map);
      });
    }

    void renderMap();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="coverage-layout">
      <div className="coverage-map-card">
        <div
          ref={mapNodeRef}
          className="coverage-leaflet-map"
          aria-label="Interactive map showing aggregated TeaTalks impressions by area"
        />
      </div>

      <div className="coverage-panel">
        <p className="eyebrow">Pilot view</p>
        <h3>{totalPartners}+ partners across high-reach areas</h3>
        <p>
          Buyers can compare where the campaign is strongest by locality, city
          zone, or campaign area. The map shows estimated 10-day hand-held
          impressions by area.
        </p>
        <div className="coverage-list">
          {coverageAreas.map((area) => (
            <div key={area.area}>
              <span>{area.area}</span>
              <strong>{area.impressions}</strong>
              <small>{area.partners} partners</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
