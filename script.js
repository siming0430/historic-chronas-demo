document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Data Source for Historic Events ---
    // Loaded from events.js

    // Tile layer only renders world content, but we let the map pan a bit beyond
    // so popups / cards near the edges are never clipped by the viewport edge.
    const worldBounds = [
        [-90, -180],
        [90, 180]
    ];
    const expandedBounds = [
        [-105, -220],
        [105, 220]
    ];

    const map = L.map('map', {
        zoomControl: false,
        maxBounds: expandedBounds,
        maxBoundsViscosity: 0.7  // elastic pull rather than hard wall
    }).setView([35, 10], 3);


    L.control.zoom({
        position: 'bottomright'
    }).addTo(map);

    // Using a light, clean map tile suitable for our vintage styling filter
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 10,
        minZoom: 2,
        noWrap: true,
        bounds: worldBounds
    }).addTo(map);

    // --- Historical Borders: Dynamic Multi-Era System ---
    // All available map years from aourednik/historical-basemaps, sorted ascending (BC = negative)
    const BORDER_ERAS = [
        { year: -3000, file: 'world_bc3000' },
        { year: -2000, file: 'world_bc2000' },
        { year: -1500, file: 'world_bc1500' },
        { year: -1000, file: 'world_bc1000' },
        { year:  -700, file: 'world_bc700'  },
        { year:  -500, file: 'world_bc500'  },
        { year:  -400, file: 'world_bc400'  },
        { year:  -323, file: 'world_bc323'  },
        { year:  -300, file: 'world_bc300'  },
        { year:  -200, file: 'world_bc200'  },
        { year:  -100, file: 'world_bc100'  },
        { year:    -1, file: 'world_bc1'    },
        { year:   100, file: 'world_100'    },
        { year:   200, file: 'world_200'    },
        { year:   300, file: 'world_300'    },
        { year:   400, file: 'world_400'    },
        { year:   500, file: 'world_500'    },
        { year:   600, file: 'world_600'    },
        { year:   700, file: 'world_700'    },
        { year:   800, file: 'world_800'    },
        { year:   900, file: 'world_900'    },
        { year:  1000, file: 'world_1000'   },
        { year:  1100, file: 'world_1100'   },
        { year:  1200, file: 'world_1200'   },
        { year:  1279, file: 'world_1279'   },
        { year:  1300, file: 'world_1300'   },
        { year:  1400, file: 'world_1400'   },
        { year:  1500, file: 'world_1500'   },
        { year:  1530, file: 'world_1530'   },
        { year:  1600, file: 'world_1600'   },
        { year:  1650, file: 'world_1650'   },
        { year:  1700, file: 'world_1700'   },
        { year:  1715, file: 'world_1715'   },
        { year:  1783, file: 'world_1783'   },
        { year:  1800, file: 'world_1800'   },
        { year:  1815, file: 'world_1815'   },
        { year:  1880, file: 'world_1880'   },
        { year:  1900, file: 'world_1900'   },
        { year:  1914, file: 'world_1914'   },
        { year:  1920, file: 'world_1920'   },
        { year:  1930, file: 'world_1930'   },
        { year:  1938, file: 'world_1938'   },
        { year:  1945, file: 'world_1945'   },
        { year:  1960, file: 'world_1960'   },
        { year:  1994, file: 'world_1994'   },
        { year:  2010, file: 'world_2010'   },
    ];

    const BASE_URL = 'https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/';
    const bordersCache = {}; // file → L.geoJSON layer (cached after first fetch)
    let currentBordersLayer = null;
    let bordersEnabled = false;

    // Pick the closest era file for a given year (rounds down, i.e. "what was the world like then")
    function getBorderEra(year) {
        if (year === null || year === undefined) return BORDER_ERAS[BORDER_ERAS.length - 1];
        let best = BORDER_ERAS[0];
        for (const era of BORDER_ERAS) {
            if (era.year <= year) best = era;
            else break;
        }
        return best;
    }

    // Curated palette: vintage, muted, distinct hues — enough variety for any era
    const COLOR_PALETTE = [
        '#C1440E', // brick red       – war/empire
        '#2E4A7A', // navy blue       – maritime power
        '#4A6B2A', // forest green    – fertile land
        '#7A4A6B', // dusty purple    – royalty
        '#6B4423', // saddle brown    – desert empire
        '#2A5C8A', // slate blue      – ocean republic
        '#8A2A2A', // dark red        – east asian
        '#4A5240', // olive grey      – northern kingdom
        '#8A6B2A', // dark gold       – island nation
        '#7A3A1A', // burnt sienna    – classical
        '#5A6B2A', // moss green      – steppe nomad
        '#6B5A2A', // khaki brown     – persian
        '#2A5A4A', // teal green      – caliphate
        '#8A5A1A', // copper          – iberian
        '#6B2A4A', // wine            – atlantic
        '#3A6B6B', // dark cyan       – east african
        '#5A3A7A', // indigo          – south asian
        '#7A6B3A', // dark tan        – mesoamerican
        '#3A5A2A', // dark lime       – central asian
        '#8A3A5A', // rose red        – byzantine
        '#2A7A5A', // jade            – southeast asian
        '#6B3A2A', // terracotta      – levantine
        '#4A2A6B', // deep violet     – norse
        '#7A5A4A', // mauve           – balkan
    ];

    // Deterministic hash of a string → index into palette
    function nameToColor(name) {
        if (!name || name.trim() === '') return '#888870'; // unnamed/unclaimed
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = (hash * 31 + name.charCodeAt(i)) >>> 0; // unsigned 32-bit
        }
        return COLOR_PALETTE[hash % COLOR_PALETTE.length];
    }

    function styleFeature(feature) {
        // Use NAME for consistent coloring; fall back to PARTOF, then grey
        const name = (feature.properties.NAME || feature.properties.PARTOF || '').trim();
        const color = nameToColor(name || null);
        return {
            fillColor: color,
            fillOpacity: name ? 0.22 : 0.06,
            color: color,
            weight: 1.2,
            opacity: name ? 0.6 : 0.25,
            dashArray: '4 3'
        };
    }

    function makeTooltip(feature, eraYear) {
        const name = feature.properties.NAME || 'Unknown';
        const partOf = feature.properties.PARTOF || name;
        const label = eraYear < 0 ? `${Math.abs(eraYear)} BC` : `${eraYear} AD`;
        return `<strong>${partOf}</strong><br><em>c. ${label}</em>`;
    }

    // Monotonically-increasing counter to cancel stale in-flight fetches
    let _loadGen = 0;

    async function showBordersForYear(year) {
        const btn = document.getElementById('toggleBorders');
        const era = getBorderEra(year);

        // Already showing exactly this era → no-op
        if (currentBordersLayer && bordersCache[era.file] === currentBordersLayer) return;

        // Remove whatever is currently on the map immediately
        if (currentBordersLayer) {
            map.removeLayer(currentBordersLayer);
            currentBordersLayer = null;
        }

        // Cache hit: instant swap, no fetch needed
        if (bordersCache[era.file]) {
            currentBordersLayer = bordersCache[era.file];
            currentBordersLayer.addTo(map);
            currentBordersLayer.bringToBack();
            const label = era.year < 0 ? `${Math.abs(era.year)} BC` : `${era.year} AD`;
            btn.textContent = `🗺 ${label} ✕`;
            return;
        }

        // Cache miss: fetch, but tag this call so stale resolves self-discard
        const myGen = ++_loadGen;
        btn.textContent = '🗺 Loading...';
        btn.disabled = true;
        try {
            const res = await fetch(BASE_URL + era.file + '.geojson');
            const data = await res.json();

            // If a newer call has already started, throw away this result
            if (myGen !== _loadGen) return;

            // Also remove any layer that might have been added while we were fetching
            if (currentBordersLayer) {
                map.removeLayer(currentBordersLayer);
                currentBordersLayer = null;
            }

            const layer = L.geoJSON(data, {
                style: styleFeature,
                onEachFeature: (feature, lyr) => {
                    lyr.bindTooltip(makeTooltip(feature, era.year), {
                        sticky: true,
                        className: 'borders-tooltip'
                    });
                }
            });
            bordersCache[era.file] = layer;
            currentBordersLayer = layer;
            currentBordersLayer.addTo(map);
            currentBordersLayer.bringToBack();
            const label = era.year < 0 ? `${Math.abs(era.year)} BC` : `${era.year} AD`;
            btn.textContent = `🗺 ${label} ✕`;
        } catch(e) {
            if (myGen === _loadGen) btn.textContent = '🗺 Borders (Error)';
        } finally {
            if (myGen === _loadGen) btn.disabled = false;
        }
    }


    function hideBorders() {
        if (currentBordersLayer) {
            map.removeLayer(currentBordersLayer);
            currentBordersLayer = null;
        }
        bordersEnabled = false;
        document.getElementById('toggleBorders').textContent = '🗺 Show Borders';
    }

    // Get the currently selected year from the slider (null = "All Events")
    function getSliderYear() {
        const idx = parseInt(document.getElementById('timeSlider').value);
        if (idx === -1) return null;
        return uniqueYears[idx]; // uniqueYears defined later; we reference it by closure
    }

    document.getElementById('toggleBorders').addEventListener('click', () => {
        if (bordersEnabled) {
            hideBorders();
        } else {
            bordersEnabled = true;
            showBordersForYear(getSliderYear());
        }
    });


    // Removed static city labels logic

    let activeMarkers = [];

    // --- 3. Manage and Display Historic Event Cards ---
    function renderMarkers(eventsToRender, isFiltered = false) {
        // Remove existing markers instantly
        activeMarkers.forEach(marker => {
            map.removeLayer(marker);
        });
        activeMarkers = [];

        const locationCounts = {};
        const primaryMarkers = [];

        eventsToRender.forEach((event, index) => {
            const locKey = `${event.lat},${event.lng}`;
            let offsetLat = event.lat;
            let offsetLng = event.lng;
            
            if (locationCounts[locKey]) {
                const count = locationCounts[locKey];
                // Apply a spiral or simple offset based on count to avoid exact overlap
                const angle = count * 0.5;
                const radius = 0.5 + (count * 0.2); // ~50-100km offset
                offsetLat += Math.sin(angle) * radius;
                offsetLng += Math.cos(angle) * radius;
                locationCounts[locKey]++;
            } else {
                locationCounts[locKey] = 1;
            }

            const blinkClass = isFiltered ? " blink" : "";
            
            let catClass = "";
            if (event.category === "Conflict & Wars") catClass = " cat-conflict";
            else if (event.category === "Culture & Religion") catClass = " cat-culture";
            else if (event.category === "Disasters") catClass = " cat-disasters";
            else if (event.category === "Politics & Empires") catClass = " cat-politics";
            else if (event.category === "Science & Exploration") catClass = " cat-science";

            const currentDotIcon = L.divIcon({
                className: 'custom-marker-container', 
                html: `
                    <div class="event-dot spark-in${blinkClass}${catClass}"></div>
                    <div class="city-tooltip">${event.location.split(',')[0]}</div>
                `,
                iconSize: [14, 14],
                iconAnchor: [7, 7],
                popupAnchor: [0, -10]
            });
            
            // Build the event card structure
            const cardHtml = `
                <div class="event-card">
                    <div class="event-card-header">
                        <h3 class="event-card-title">${event.title}</h3>
                        <div class="event-card-meta">
                            <span class="event-card-year">${event.year}</span>
                            <span class="event-card-loc">${event.location}</span>
                        </div>
                    </div>
                    <p class="event-card-desc">${event.description}</p>
                </div>
            `;
            
            const createMarker = (lng) => {
                const marker = L.marker([offsetLat, lng], { icon: currentDotIcon });
                marker.bindPopup(cardHtml, {
                    closeButton: false, // Keep minimalist interface 
                    offset: L.point(0, -5),
                    autoPan: false // We handle panning manually on click
                });
                
                marker.on('click', (e) => {
                    const targetZoom = Math.max(map.getZoom(), 5);
                    map.flyTo(e.latlng, targetZoom, {
                        animate: true,
                        duration: 0.8
                    });
                });
                marker.addTo(map);

                // Using micro-interactions: stagger marker drops
                if (marker.getElement()) {
                    const dot = marker.getElement().querySelector('.event-dot');
                    if (dot) {
                        // Dynamically calculate delay: max 1.5 seconds total stagger time for all markers
                        const dynamicDelay = Math.min(0.08, 1.5 / eventsToRender.length);
                        dot.style.animationDelay = `${index * dynamicDelay}s`;
                    }
                }
                return marker;
            };

            const m = createMarker(offsetLng);
            activeMarkers.push(m);
            primaryMarkers.push(m);
        });

        // Smart map view transitions
        if (isFiltered && eventsToRender.length > 0) {
            // When filtering by a specific year, float the camera to it
            if (eventsToRender.length === 1) {
                map.flyTo([eventsToRender[0].lat, eventsToRender[0].lng], 5, {
                    animate: true,
                    duration: 1.5
                });
            } else {
                const group = new L.featureGroup(primaryMarkers);
                map.flyToBounds(group.getBounds(), { animate: true, duration: 1.5, padding: [50, 50] });
            }
        } else if (!isFiltered) {
            // If resetting view, zoom out beautifully 
            map.flyTo([35, 10], 3, { animate: true, duration: 1.5 });
            map.closePopup();
        }
    }

    // --- 4. Wire Timeline Slider Logic ---
    const timeSlider = document.getElementById('timeSlider');
    const yearReadout = document.getElementById('yearReadout');
    const categoryFilter = document.getElementById('categoryFilter');
    
    // Auto-sort chronologically
    const sortedEvents = [...historyEvents].sort((a, b) => a.year - b.year);
    const uniqueYears = [...new Set(sortedEvents.map(e => e.year))];
    
    // Set max on slider dynamically based on number of events
    timeSlider.max = uniqueYears.length - 1;

    let currentCategory = "All";

    function applyFilters() {
        let filteredEvents = sortedEvents;
        
        // Filter by category
        if (currentCategory !== "All") {
            filteredEvents = filteredEvents.filter(ev => ev.category === currentCategory);
        }
        
        // Filter by time slider
        const index = parseInt(timeSlider.value);
        let selectedYear = null;
        if (index === -1) {
            yearReadout.textContent = "All Events";
            renderMarkers(filteredEvents, false); 
        } else {
            selectedYear = uniqueYears[index];
            yearReadout.textContent = selectedYear > 0 ? selectedYear + " AD" : Math.abs(selectedYear) + " BC";
            filteredEvents = filteredEvents.filter(ev => ev.year === selectedYear);
            renderMarkers(filteredEvents, true); 
        }

        // If borders are on, update to the matching era for this year
        if (bordersEnabled) {
            showBordersForYear(selectedYear);
        }
    }


    categoryFilter.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        applyFilters();
    });

    // Handle user selection & dynamic map refreshing
    timeSlider.addEventListener('input', (e) => {
        applyFilters();
    });

    // Start by rendering all historical events
    applyFilters();
});
