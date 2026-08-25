qx.Class.define("qxDesktop.window.Calculator",
{
	extend : qx.ui.window.Window,
	
	construct : function()
	{
		this.base(arguments, "Calculator", "resource/icon/22/apps/utilities-calculator.png");
		var layout = new qx.ui.layout.VBox(3);
		this.setLayout(layout);
		
		this.resultDisplay = new qx.ui.basic.Label("0").set({
			allowGrowX: true,
			allowGrowY: true,
			textAlign: "right",
			font: "bold",
			decorator: "main"
		});
		this.add(this.resultDisplay, {flex:1});
		
		var buttonContainer = new qx.ui.container.Composite();
		var grid = new qx.ui.layout.Grid(3, 3);
		buttonContainer.setLayout(grid);
		this.add(buttonContainer, {flex:6});
		
		var labels = [
			["7", "8", "9", "÷", "Clear", null],
			["4", "5", "6", "*", "(", ")"],
			["1", "2", "3", "-", "^2", "√"],
			["0",".","%","+","=",null]
		];
		
		var buttons = {};
		for (var row = 0; row < 4; row++) {
			grid.setRowFlex(row, 1);
			for (var column = 0; column < 6; column++) {
				grid.setColumnFlex(column, 1);
				var label = labels[row][column];
				if (label) {
					var button = new qx.ui.form.Button(label).set({
						rich: true,
						allowShrinkX: false
					});
					buttonContainer.add(button, {row: row, column: column});
					buttons[label] = button;
				}
			}
		}
		
		buttons["="].setLayoutProperties({colSpan: 2});
		buttons["Clear"].setLayoutProperties({colSpan: 2});
		
		//add functions to members but set them here, for key presses or clicks on buttons.
		for (label in buttons) {
			buttons[label].addListener("execute", function(e) {
				var button = e.getTarget();
				switch (button.getLabel()) {
				case "=":
					if (this.resultDisplay.getValue() == "9+10") {
						this.resultDisplay.setValue("21");
					} else if (this.resultDisplay.getValue() == "2+2") {
						this.resultDisplay.setValue("fish");
					} else {
						var result = this.resultDisplay.getValue();
						this.resultDisplay.setValue(eval(result));
					}
					break;
				case "Undo":
					this.memory = 0;
					break;
				case "Clear":
					this.resultDisplay.setValue("0");
					break;
				case ".":
					this.resultDisplay.setValue(this.resultDisplay.getValue() + button.getLabel());
					break;
				default:
					if (this.resultDisplay.getValue() == "0") {
						this.resultDisplay.setValue(button.getLabel());
					} else {
						this.resultDisplay.setValue(this.resultDisplay.getValue() + button.getLabel());
					}
					break;
				}
			}, this);
		}
	},
	
	members :
	{
		resultDisplay: null,
		memory: null
	}
});