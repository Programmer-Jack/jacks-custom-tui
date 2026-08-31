import {
    BoxRenderable,
    createCliRenderer,
    FrameBufferRenderable,
    InputRenderable,
    InputRenderableEvents,
    RGBA,
    TabSelectRenderable,
    TabSelectRenderableEvents,
    TextAttributes,
    TextRenderable,
    white,
} from "@opentui/core";

// Globals
const mainColor = "#0ff";
const deselectedColor = "#0aa";
const focusedColor = "#f00"

const renderer = await createCliRenderer({ exitOnCtrlC: true });

// renderer.root.justifyContent = "flex-start";
// renderer.root.alignItems = "stretch";

const panel1 = new BoxRenderable(renderer, {
    id: "panel1",
    width: `${100}%`,
    height: `${100 / 4}%`,
    borderStyle: "single",
    borderColor: "#0ff",
    title: "Panel 1",
    titleAlignment: "center",

    justifyContent: "flex-start",
    alignItems: "stretch"
});

const panel2 = new BoxRenderable(renderer, {
    id: "panel2",
    width: `${100}%`,
    height: `${100 / 4}%`,
    borderStyle: "single",
    borderColor: "#0ff",
    title: "Panel 2",
    titleAlignment: "center",

    justifyContent: "flex-start",
    alignItems: "stretch"
});

const panel3 = new BoxRenderable(renderer, {
    id: "panel3",
    width: `${100}%`,
    height: `${100 / 4}%`,
    borderStyle: "single",
    borderColor: "#0ff",
    title: "Panel 3",
    titleAlignment: "center",

    justifyContent: "flex-start",
    alignItems: "stretch"
});

const tabPanel = new TabSelectRenderable(renderer, {
    id: "tabSelect",
    width: `${100}%`,
    tabWidth: 20,
    options: [
        { name: "Tab 1", description: "A tab." },
        { name: "Tab 2", description: "Another tab." },
        { name: "Tab 3", description: "Yet another tab." }
    ],

    textColor: deselectedColor,
    focusedTextColor: focusedColor,
    selectedTextColor: mainColor,
    backgroundColor: "transparent",
    focusedBackgroundColor: "transparent",
    selectedBackgroundColor: "transparent",
    selectedDescriptionColor: deselectedColor
});

tabPanel.on(TabSelectRenderableEvents.ITEM_SELECTED, (index, option) => {
    console.log(`Tab selected: ${option.name}`);
}); focusedColor

const canvas = new FrameBufferRenderable(renderer, {
    id: "canvas",
    width: renderer.width,
    height: renderer.height / 4,
    position: "relative",
})

// Custom rendering in the frame buffer

var h = canvas.frameBuffer.height / 2;
// canvas.frameBuffer.fillRect(0, h, canvas.frameBuffer.width, 1, RGBA.fromHex(focusedColor));

for (let index = 0; index < renderer.width; index++) {
    canvas.frameBuffer.setCell(index, 
                               h + h * (Math.sin(index / 12)), 
                               "x", 
                               RGBA.fromHex(mainColor), 
                               RGBA.fromHex("#001f1f"));
}

// Putting it all together

panel1.add(tabPanel);

renderer.root.add(panel1);
renderer.root.add(panel2);
// renderer.root.add(canvas);
renderer.root.add(panel3);

tabPanel.focus();