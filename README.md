# Chapter-1-MECH-305

## Interactive Chapter 1

Interactive companion to Gere & Goodno, Mechanics of Materials, Brief Edition (2012), Chapter 1, sections 1.1–1.8. Original lesson text and practice examples; no textbook pages, images or PDF included.

## Use

Open index.html in a browser, or serve this folder on GitHub Pages. It uses only local HTML, CSS and JavaScript, with no API key, framework or build step. Browser practice stores progress on the current browser and origin. It has no teacher dashboard or central grade collection.

Import chapter-1-scorm12.zip into a SCORM 1.2-capable LMS as an activity. Launch from the LMS for grade reporting. Upload the ZIP intact: imsmanifest.xml is at its root. This package reports best score, status, location, session time and resume state. Completion requires all eight lessons marked reviewed plus a quiz score of at least 80%. Quiz attempts are unlimited; best score retained. Resume state includes lab values and draft quiz answers. Click Save & finish session before leaving an LMS launch.

Engineering reference calculations and the runtime have been tested with Node and a simulated SCORM 1.2 API. Full browser rendering and interaction checks could not run because the execution environment has no working browser binary and package downloads are blocked. Verify layout, interactions, import, relaunch, score and completion in your browser and actual LMS before assigning. This is not a certified conformance claim. Assessment answers are client-side and suitable for formative practice rather than secure examinations.

## GitHub Pages

For an existing Pages site, copy this folder to a new `chapter-1/` directory inside its publishing source. Preserve existing site files and settings. The lesson will appear at the existing site URL plus `/chapter-1/`. For a new standalone repository, these files may be placed at the publishing root; configure Settings → Pages for the intended branch and root folder. Do not upload the textbook PDF or scratch files.

GitHub Pages hosts the lesson UI; it does not supply the SCORM LMS API or gradebook. Use the separate ZIP in an LMS for those features.

## Scope and assumptions

SI units: forces kN, dimensions mm, stresses MPa; axial E in GPa and pad G in MPa. Three labs: centric axial bar, uniform shear pad, and three-mode pin connection design. Each recalculates immediately and shows substitutions, results and a visual. Connection allowable stresses already include the chosen safety factors. Compression buckling, fatigue, edge tear-out, supporting-plate checks and nonlinear material response are outside scope. Default properties are illustrative inputs, not a material certification.

## Edit and package

Edit lesson content, question bank and defaults in app.js; calculations are in physics.js. SCORM integration is in scorm.js. Package the five website assets plus imsmanifest.xml directly at the ZIP root. A source ZIP includes this README. No external network resources are required.

## Enable this repository’s website

Open [Settings → Pages](https://github.com/ibrahimfadeel86/Chapter-1-MECH-305/settings/pages). Select **Deploy from a branch**, **main**, and **/(root)**, then Save. Private repository Pages requires a supported paid plan; GitHub Free requires a public repository. Visibility has not been changed.

After successful publication, the expected address is https://ibrahimfadeel86.github.io/Chapter-1-MECH-305/ . This is not a claim that the site is already live.

[Download the SCORM 1.2 package](chapter-1-scorm12.zip). Import this ZIP into an LMS for grade reporting.


## 3D application studio — revision 2

Lessons and labs now include offline, rotatable shaded 3D models of an industrial tie-rod test bench, a bridge girder on an elastomeric bearing, and a lifting-linkage pin connection. Use the three application buttons at the top of the module. Drag to orbit or use the keyboard/view buttons; zoom, hide labels, inspect load arrows, and explode the bridge/pin assemblies. The axial and shear labs have optional exaggerated elastic deformation; invalid elastic-model conditions suppress it.

Each scenario includes a practical design challenge and an explanation of the load path and modeling assumptions. These are idealized teaching models, not photorealistic scans or finite-element analyses. The tie-rod model normalizes length and enlarges diameter for visibility. The pad and connection geometry responds to dimensions; context structures are schematic. Captions identify deformation magnification. All models work offline inside the SCORM package without CDN dependencies.

`scenes.js` implements mesh projection, shading and interaction; `applications.js` contains scenario briefs. The SCORM ZIP and manifest include both. Existing learning progress and quiz scoring remain compatible.

Validation: numerical engineering and simulated SCORM checks passed; native-canvas rendering and controller tests covered rotation, keyboard/pointer input, zoom, exploded views, numeric updates, invalid-input guards, lesson/lab navigation and the quiz route. Rendered model images were visually inspected. Full browser layout and actual LMS testing remain outstanding.


## Figure controls — revision 3

Above every 3D figure, select Dark studio, Light studio, Plain white, Blueprint, or Custom colour. The colour picker selects a solid custom background; Show ground grid can be switched off independently. Reset background restores Dark studio with its grid. These appearance choices apply across lessons and labs and are remembered in this browser when local storage is available. They do not change engineering calculations, quiz scores or SCORM completion.

Below each figure, radio buttons select horizontal rotation angles of 0°, 30°, 45°, 60°, 90° or 180°. No numeric angle entry is required. Pointer and keyboard rotation remain available; Free rotation indicates a view that does not match one of the presets. Front selects 0° and resets elevation; Isometric restores the original perspective and zoom without changing background preferences.

Rendering and controller checks cover all presets, custom colour, grid, browser persistence, blocked storage and all six rotation radios. Model snapshots were visually inspected; full browser layout and actual LMS validation remain outstanding.
