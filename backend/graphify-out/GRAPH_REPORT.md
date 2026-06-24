# Graph Report - /Users/yt/Desktop/TREKS_POC/backend  (2026-06-23)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 22 nodes · 53 edges · 4 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13cc5e27`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]

## God Nodes (most connected - your core abstractions)
1. `chat()` - 10 edges
2. `build_specific_flight_reply()` - 6 edges
3. `find_direct_staff_travel_match()` - 6 edges
4. `normalize_text()` - 5 edges
5. `find_flight_in_message()` - 5 edges
6. `find_flight_in_history()` - 5 edges
7. `search_staff_travel_chunks()` - 5 edges
8. `contains_any()` - 4 edges
9. `find_flight_by_number()` - 4 edges
10. `is_flight_follow_up()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `ChatMessage` --inherits--> `BaseModel`  [EXTRACTED]
  main.py →   _Bridges community 1 → community 2_
- `find_flight_by_number()` --references--> `Any`  [EXTRACTED]
  main.py → main.py  _Bridges community 1 → community 0_
- `build_staff_travel_reply()` --references--> `Any`  [EXTRACTED]
  main.py → main.py  _Bridges community 0 → community 2_

## Import Cycles
- None detected.

## Communities (4 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.42
Nodes (9): Any, build_flight_reply(), build_specific_flight_reply(), contains_any(), find_direct_staff_travel_match(), get_staff_travel_chunk_by_id(), is_flight_follow_up(), normalize_text() (+1 more)

### Community 1 - "Community 1"
Cohesion: 0.48
Nodes (5): ChatMessage, extract_flight_number(), find_flight_by_number(), find_flight_in_history(), find_flight_in_message()

### Community 2 - "Community 2"
Cohesion: 0.50
Nodes (5): BaseModel, build_staff_travel_reply(), chat(), ChatRequest, ChatResponse

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `chat()` connect `Community 2` to `Community 0`, `Community 1`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Why does `Any` connect `Community 0` to `Community 1`, `Community 2`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Why does `ChatMessage` connect `Community 1` to `Community 2`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._