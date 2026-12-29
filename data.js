const DATA = {
  dims: [
    ["Wall","138 in wide, 108 in (9 ft) ceiling"],
    ["Studs (verify)","16 in on center; 16, 32, 48 … 128 in from the left corner"],
    ["Material","3/4 in birch plywood (measure the real thickness, about 0.7 in); two layers glued face to face, about 1.45 in thick"],
    ["Upper shelves (2)","120 in long, from 14 to 134 in; 7.25 in deep; tops at 78 and 94 in"],
    ["Lower shelf (1)","70 in long, from 62 to 132 in; 7.25 in deep; top at 62 in"],
    ["Uprights (4)","About 1.45 in wide by 3.5 in deep; centers at 32, 64, 96, 128 in"],
    ["Upright A (1)","At 32 in: bottom 74 in, top 107.5 in, 33.5 in long"],
    ["Upright B (3)","At 64, 96 and 128 in: bottom 58 in, top 107.5 in, 49.5 in long"],
    ["Left overhang","The upper shelves extend 18 in past the upright at 32 in (to 14 in). Keep that end to about 4 to 5 lb"],
    ["Shelf joint","1/4 in dado each side of the upright; shelf notched about 1 in wide by 3-9/16 in deep"],
    ["Visible edges","1-1/2 in birch edge banding"]
  ],
  shopping: [
    ["Wood", [
      ["Birch plywood","3/4 in, 4×8 ft sheet, best faces on both sides","2","All shelf and upright layers"],
      ["Birch edge banding","2 in wide so it covers the 1.45 in edge, pre-glued, 25 ft roll (about 47 ft needed)","2","Shelf fronts and ends, upright fronts"]
    ]],
    ["Fasteners and glue", [
      ["Structural wood screws","1/4 in × 6 in structural screws, star drive (or #10 × 5-1/2 to 6 in); 15 needed, add 5 spares","25","Uprights to studs"],
      ["Birch plugs or plug cutter","3/8 in","1 pack","Hiding screw heads"],
      ["Cedar shims","Pack of thin wood shims","1 pack","Bowed drywall, leveling"],
      ["Wood glue","Titebond III, 16 oz","2","Laminating, dados"],
      ["Pocket-hole jig + screws (optional)","Jig for 1.5 in stock, about 10 screws, 3 to 3-1/2 in","1","Tying shelves to the wall"]
    ]],
    ["Finish", [
      ["Sandpaper","80 to 120, 150, 180, 220 and 320 grit","1 pack each","Sanding"],
      ["Pre-stain wood conditioner","Oil-based if you use an oil or gel stain, 1 pt","1","Birch blotches without it; always on the edges"],
      ["Light gel stain (optional)","Skip it for a natural look","1 qt","Only if you want a tint"],
      ["Clear polyurethane","Water-based, satin, wipe-on or brush-on, 1 qt","1","Keeps birch pale; 3 thin coats"],
      ["Painter's tape","1 in","2 rolls","Cut lines, dado edges, masking"],
      ["Rags, gloves, foam brushes","Lint-free rags, nitrile gloves","1 pack each","Applying stain and poly"]
    ]],
    ["LED lighting", [
      ["LED strip","24 V, warm white 3000 K, about 25 ft total","2 reels","Under each shelf"],
      ["Aluminum channel with diffuser","2 m lengths","5","Holds the strip, hides the dots"],
      ["LED driver","24 V, 150 W (180 W if strip is 5 W/ft)","1","Powers all strips"],
      ["Low-voltage wire and connectors","18 AWG, 2-conductor, 30 ft","1","Strip feeds"],
      ["Wire clips, switch or dimmer","Small clear clips; inline switch or dimmer for 24 V","1 pack, 1 switch","Routing wire, on/off"]
    ]],
    ["Tools and supplies you may not own", [
      ["Edge-banding trimmer or sharp chisel","Any","1","Trimming banding flush"],
      ["Bar or pipe clamps","36 to 48 in","6","Gluing layers"],
      ["Foam insulation board","4×8 ft sheet, 1 to 2 in thick","1","Supports plywood while cutting"],
      ["Saw blade","60 to 80 tooth, fine finish","1","Clean cuts in veneer plywood"],
      ["Router bit","1/2 in straight","1","Cutting the dados"],
      ["Drill and driver bits","3/16 in bit, counterbore or countersink, star-drive","1 set","Pilot holes, driving screws"],
      ["Jigsaw blades","Fine-tooth wood, down-cut if available","2","Cutting the shelf notches"],
      ["Stud finder","With AC detection","1","Confirming studs at 16 in"]
    ]]
  ],
  cuts: [
    ["Shelf layer, long","7.25 × 96 in","4","Strips A1 to A4"],
    ["Shelf layer, short","7.25 × 24 in","4","One each from A5 and A6, two from S7"],
    ["Lower shelf layer","7.25 × 70 in","2","One each from A5 and A6"],
    ["Upright A piece","3.5 × 33.5 in","2","One each from U1 and U2"],
    ["Upright B piece","3.5 × 49.5 in","6","One each from U1 to U6"]
  ],
  marks: [
    ["Upright A (1)","About 1.45 × 3.5 × 33.5 in","Stud 32; bottom 74 in, top 107.5 in; dados start (4 − t) and (20 − t) up from the bottom"],
    ["Upright B (3)","About 1.45 × 3.5 × 49.5 in","Studs 64, 96, 128; bottom 58 in, top 107.5 in; dados start (4 − t), (20 − t), (36 − t) up from the bottom"],
    ["Upper shelf (2)","About 1.45 × 7.25 × 120 in","Notches centered 18, 50, 82 and 114 in from the left end"],
    ["Lower shelf (1)","About 1.45 × 7.25 × 70 in","Notches centered 2, 34 and 66 in from the left end"]
  ],
  tools: [
    "Tape measure, pencil, speed square, 4 ft level",
    "Stud finder with AC detection; a laser level helps but is optional",
    "Circular saw with a straightedge guide or table saw, 60 to 80 tooth blade; miter saw for short cuts",
    "Jigsaw, 3/4 in chisel and mallet for the shelf notches",
    "Router with 1/2 in straight bit and edge guide, or table saw with dado stack, for the dados",
    "Household iron and a block for edge banding; banding trimmer or sharp chisel",
    "Drill or driver, 3/16 in bit, countersink or counterbore bit, star-drive bit",
    "3/8 in plug cutter and flush-cut saw, if you make your own plugs",
    "Sanding blocks and a random orbit sander for the edges only",
    "Six or more 36 to 48 in clamps",
    "Dust mask, eye and ear protection",
    "A second person to lift and slide in the 120 in shelves (about 28 lb each)"
  ],
  build: [
    "Inspect both sheets. Mark the better face of each; that face goes outside on every glued part.",
    "Break the sheets into strips as shown in the cut diagram. Support the sheet on foam board on the floor, put painter's tape along each cut line, and use a 60 to 80 tooth blade: good face down with a circular saw, good face up on a table saw. Rip with the veneer grain running along the 96 in length.",
    "Cross-cut the strips into the pieces in the cut list. Cut the upright pieces 1/4 in long so you can trim them after gluing; cut the shelf pieces to the exact length.",
    "Glue the uprights first: two same-length pieces face to face, better faces outward, edges flush, clamped every 8 in. Leave 24 hours, then trim each to its finished length (33.5 in for A, 49.5 in for B).",
    "Measure the glued upright thickness; it should be near 1.45 in. The core left after the dados is that thickness minus 1/2 in, and each shelf notch is that core width plus 1/16 in, so about 1 in wide.",
    "Mark the shelf notches on every shelf layer, 3-9/16 in deep and open at the back edge. Upper shelf notches are centered 18, 50, 82 and 114 in from the left end; lower shelf notches 2, 34 and 66 in. Cut inside the lines with a jigsaw, pare to the line with a chisel, and use the first layer as a template for the others. If the layers are already glued, cut through both at once the same way.",
    "Glue the shelves. For each upper shelf, layer one (top) is a 96 in piece at the left end plus a 24 in piece at the right, so its seam falls at 110 in from the wall's left corner; layer two (bottom) is a 24 in piece at the left plus a 96 in piece at the right, so its seam falls at 38 in. No two seams line up, and the full-length piece in the other layer spans each one. Clamp across each seam with a scrap strip so the two pieces stay flush. The lower shelf is two 70 in layers with no seam. Line up the notches, spread glue over the whole face, clamp every 8 to 10 in, wipe off squeeze-out, and leave 24 hours.",
    "Measure the glued shelf thickness, called t (about 1.45 in). Each dado is 1/4 in deep and t + 1/32 in tall. Measured up from the bottom of the upright, a dado starts at 4 − t, 20 − t and 36 − t inches: about 2.55, 18.55 and 34.55 in. Upright A gets the first two; upright B gets all three.",
    "Test the dado setup on a scrap strip with a notched off-cut: it should slide in without slop. Then rout the dados on both side faces of every upright, in two light passes with a sharp bit and tape along the edges to limit chipping.",
    "Dry-fit one shelf end on one upright. If the shelf binds, widen the notch a hair; do not cut the dado deeper.",
    "Flush the glued edges first: with a microplane or a sanding block (80 to 120 grit) until you cannot feel a step between the layers. Edge banding is very thin and will not hide one. Then sand by hand with a block at 150 to 180 grit. The face veneer is only about 1/40 in thick, so avoid coarse grits and power sanders on the faces. An orbital sander is fine on the edges if the pad stays flat; finish with a hand block.",
    "Apply the edge banding: iron it on at a cotton setting, press with a block until it cools, trim the overhang with a chisel or trimmer, and sand flush by hand. Band the shelf fronts and ends and the upright fronts; leave notch edges and dado faces bare.",
    "Mask each dado floor and notch face with painter's tape so those surfaces stay bare for glue.",
    "Test your whole finish on a scrap of birch plywood with a glued edge and a piece of banding. Birch blotches, so brush on the pre-stain conditioner (faces and edges), wait 5 to 15 minutes, wipe off the excess, and stain within 2 hours if you are staining. A light gel stain is the most forgiving; for a natural look skip the stain. Then apply two to three thin coats of clear water-based polyurethane, sanding lightly with 320 grit between coats, and let the last coat cure a day before moving the parts."
  ],
  install: [
    "Find every stud with the stud finder and mark both edges and the center at several heights. Confirm centers with a thin nail or probe in a spot the shelves will hide. Scan for wires and pipes. If the studs are not at 32, 64, 96 and 128 in, move the upright positions and shelf notch marks to the real stud centers before you cut anything.",
    "With a level or laser, mark the bottom of each upright (74 in for the A upright, 58 in for the three B uprights) and the bottom of each shelf (62 − t, 78 − t and 94 − t: about 60.55, 76.55 and 92.55 in).",
    "Drill 3/16 in clearance holes through each upright, in the front (narrow) edge, centered on its width. Measured up from the bottom end, put the holes at 8, 14 and 27 in on the A upright, and at 7, 14, 27 and 42 in on a B upright. These all sit at least 2-1/2 in clear of the dados (the dados start at 2.55, 18.55 and 34.55 in). Do not put a hole inside a dado: the core there is only about 1 in wide. Counterbore each hole 1/2 in deep so a 3/8 in plug fits over the screw head. A #10 head is about 3/8 in across, so test one on scrap; if it binds, widen the counterbore to 7/16 or 1/2 in and use matching plugs.",
    "Start with the tallest upright at the 128 in stud. Hold it on its height mark, check plumb, drill a 1/8 in pilot hole into the stud through each hole, and drive the 6 in structural screws until snug. The screw passes through about 3 in of upright (after the counterbore) and 1/2 in of drywall, so a 6 in screw reaches about 2-1/2 in into the stud; shorter screws, such as 4 in, will not hold. Do not overtighten; the face should sit flat to the wall, not crushed.",
    "Mount the other uprights the same way (96, 64, then 32 in). After each one, lay a straightedge across the dados of neighboring uprights and check that they line up at the same height. If the drywall is bowed, slip a thin shim behind the upright at the screw before you tighten.",
    "Dry-slide each shelf in without glue first, from the front, with a helper. Each notch should slip over its upright, the tongues should enter the dados, and the shelf should push back until it touches the wall. If it binds at one upright, sand that notch, not the dado.",
    "Slide the shelf out, put a thin bead of wood glue on each bare dado floor and notch face, and slide it back in. Wipe off squeeze-out right away. Order: the 70 in lower shelf (top at 62 in, on uprights at 64, 96 and 128), then the 78 in shelf, then the 94 in shelf.",
    "Check each shelf with a level; adjust with a thin shim under the shelf at an upright if needed.",
    "Optional: tie a shelf to the wall at a stud that has no upright (16, 48, 80 and 112 in for the upper shelves; 80 and 112 in for the lower shelf). The one at 16 in also steadies the left overhang. Drill a pocket hole in the top face near the back edge, angled toward the back, and drive a 3 to 3-1/2 in pocket screw so it reaches at least 1 in into the stud. Test the geometry on a scrap against a stud first, and plug the pocket holes afterward.",
    "Glue 3/8 in plugs over every screw head, trim flush with a flush-cut saw, sand, and touch up the finish.",
    "Wait 24 hours for the glue before loading the shelves, then add weight gradually."
  ],
  ledFacts: [
    ["Strip lengths","About 116 in under each upper shelf and 66 in under the lower; roughly 298 in (24.8 ft) total"],
    ["Power","24 V strip draws 4 to 5 W/ft, so about 100 to 125 W. Size the driver at least 20% above the total; for 5 W/ft choose 180 W"],
    ["Feeds","Keep each run under about 16 ft (5 m) from its power end; every run here is under 10 ft, so one end feed each"]
  ],
  led: [
    "Cut the channels to the shelf lengths with a hacksaw or miter saw and a fine blade.",
    "Mark a line along each shelf underside 1-1/2 in back from the front edge. The notches and dados only occupy the back 3-9/16 in of the shelf, so this front zone is clear for the full length. Screw each channel on that line using its clips, and predrill so the screws do not break through the top. Optional: after gluing the shelf (before staining), rout a 3/4 in wide, 1/2 in deep groove along that line and set the channel into it, which leaves about 0.95 in of solid wood above.",
    "Stick the strip into the channel, solder or clip on the feed wire at the end nearest an upright, and snap the diffuser on.",
    "Run the low-voltage wire in the front zone beside the channel, not along the back edge: the back edge is blocked at every upright, because each notch is filled by its upright. Take it to the right end of the shelf, where there is no upright in the way, then back to the wall and down the wall past the end of the shelf with small clear clips or a cord cover painted to match the wall. Plan this path before you finish the shelves.",
    "Join the wires from all three strips at one connector block or splitter near the driver. Put the driver where it is ventilated and reachable, such as behind the desk next to an outlet, and plug it in through a switch or dimmer.",
    "Test every strip with the room lights off before you load the shelves."
  ],
  checks: [
    "Confirm stud centers fall at 16, 32, 48 … 128 in from the left corner, using a stud finder and a probe.",
    "Confirm the ceiling is 108 in and reasonably flat; the uprights stop at 107.5 in.",
    "Confirm the desk monitor's right edge is at or left of about 59 in. The lower shelf starts at 62 in, about 2.5 in from a 44 in wide monitor centered on the desk; trim the shelf's left end if yours is wider.",
    "Confirm the desk monitor's top at standing height stays under about 70 in; the lowest upper shelf's underside is at about 76.55 in.",
    "Confirm the rig monitor's top stays under about 58 in; the lower shelf's underside is at about 60.55 in and the monitor sits about 6 in from the wall, partly under the shelf.",
    "Confirm the window trim on the left wall clears the left shelf end at 14 in from the corner.",
    "Measure the real thickness of the plywood and edge banding at the store; the plan assumes about 0.73 in plywood and 1-1/2 in banding.",
    "Confirm the sheet price and banding price at Lowe's.",
    "Scan the wall for wires and pipes before you drill."
  ],
  safety: [
    "Plan on no more than about 10 lb per foot of shelf; put anything heavy directly over an upright, and keep the heaviest items on the lowest shelf.",
    "Each 120 in shelf weighs about 28 lb and the 70 in shelf about 16 lb. Lift them with a helper.",
    "When you stand the desk up, keep tall items away from the desk's right rear corner, since the lower shelf's left end sits just above it.",
    "Keep the 18 in overhang at the left end of the upper shelves to light items, about 4 to 5 lb.",
    "Wear a dust mask and eye and ear protection when cutting and sanding birch plywood.",
    "Use a UL-listed driver and keep all mains-voltage wiring outside the wall. If you want wires hidden in the wall, hire an electrician."
  ]
};
