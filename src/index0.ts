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
const secondaryColor = "#0aa";
const accentColor = "#f00"

// Create renderables

const renderer = await createCliRenderer({ exitOnCtrlC: true, targetFps: 30 });

const outerPanel = new BoxRenderable(renderer, {
	id: "outerPanel",
	width: `${100}%`,
	height: `${100}%`,
	borderStyle: "single",
	borderColor: "#0ff",
	title: "Main",
	titleAlignment: "center",

	justifyContent: "flex-start",
	alignItems: "stretch"
});

const tabPanel = new TabSelectRenderable(renderer, {
	id: "tabSelect",
	width: `${100}%`,
	tabWidth: 20,
	options: [
		{ name: "Math", description: "Some mathematics!" },
		{ name: "Tab 2", description: "Another tab." },
		{ name: "Tab 3", description: "Yet another tab." }
	],

	textColor: secondaryColor,
	focusedTextColor: accentColor,
	selectedTextColor: mainColor,
	backgroundColor: "transparent",
	focusedBackgroundColor: "transparent",
	selectedBackgroundColor: "transparent",
	selectedDescriptionColor: secondaryColor
});

tabPanel.on(TabSelectRenderableEvents.ITEM_SELECTED, (index, option) => {
	console.log(`Tab selected: ${option.name}`);
}); accentColor

var mathCanvas = new FrameBufferRenderable(renderer, {
	id: "canvas",
	width: renderer.width,
	height: renderer.height - 3,
});

// Custom rendering in the frame buffer

var middleY = mathCanvas.frameBuffer.height / 2 - 1;
var middleX = mathCanvas.frameBuffer.width / 2;

for (let index = 1; index < mathCanvas.frameBuffer.width - 2; index += 4) {
	mathCanvas.frameBuffer.setCellWithAlphaBlending(index, middleY, "—", RGBA.fromHex(secondaryColor), RGBA.fromHex("#0000"));
}

for (let index = 0; index < mathCanvas.frameBuffer.height - 2; index += 3) {
	mathCanvas.frameBuffer.setCellWithAlphaBlending(middleX, index, "|", RGBA.fromHex(secondaryColor), RGBA.fromHex("#0000"));
}

mathCanvas.frameBuffer.setCellWithAlphaBlending(middleX, middleY, "+", RGBA.fromHex(secondaryColor), RGBA.fromHex("#0000"));

for (let index = 0; index < mathCanvas.frameBuffer.width - 2; index++) {
	mathCanvas.frameBuffer.setCellWithAlphaBlending(index,
													middleY + 6 * Math.sin(index / 6),
													"+", 
													RGBA.fromHex(accentColor), 
													RGBA.fromHex("#00000000"));
}

// Putting it all together

outerPanel.add(tabPanel);
outerPanel.add(mathCanvas);

renderer.root.add(outerPanel);

// Focus

tabPanel.focus();