/**
 * Games.js
 * right now it's just
 * A tic tac toe game
 */
qx.Class.define("qxDesktop.window.Terminal",
{
	extend : qx.ui.window.Window,
	
	members : {
		terminal : null,
		data : null,
		hackFBI : function () {
			setTimeout(this.addChar, 250);
		},
		addChar : function () {
			switch (true) {
				case (this.count < 15):
					this.setValue(this.Value+this.string1.substring(this.count,1));
					break;
				case (this.count == 16):
					this.setValue(this.Value+this.string2);
					break;
				case (this.count == 17):
					this.setValue(this.Value+".");
					break;
			}
			//this.setValue(this.Value()+"a");
			this.count++;
		},
		count : 0,
		string1 : "telnet FBI.com\n",
		string2 : "Connecting...",
		string3 : "Connection Established\nFBI.com >"
		
	},
	
	construct : function()
    {
		this.base(arguments, "Terminal", "resource/icon/16/apps/utilities-terminal.png");
		
		//layout defined:
		var layout = new qx.ui.layout.Grow();
		this.setLayout(layout);
		this.setContentPadding(0);
		this.terminal = new qx.ui.form.TextArea();
		this.terminal.setBackgroundColor("#000000");
		this.terminal.setValue(">");
		this.terminal.getContentElement().setStyle("caret-shape", "underscore");
		this.terminal.getContentElement().setStyle("caret-color", "purple");
		this.terminal.setWidth(800);
		this.terminal.setHeight(300);
		this.add(this.terminal);
		
		
		//ears out
		this.terminal.addListener("input", this.hackFBI, this);
		
    }
});