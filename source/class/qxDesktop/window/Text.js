//textWindow will allow the display of simple text 
//like terms&conditions or help topics
//arguments required are "windowName", and "windowContent"
qx.Class.define("qxDesktop.window.Text",
{
	extend : qx.ui.window.Window,

    construct : function(windowName, windowContent)
    {
		this.base(arguments, windowName);
		this.set({
			contentPadding: 0,
			zIndex:10
		});
		//build the content label:
		var label = new qx.ui.basic.Label().set({
			value: qx.util.Base64.decode(windowContent),
			rich : true,
			paddingLeft: 10,
			paddingRight: 10,
			paddingTop: 5,
			zIndex: 10
		});
		this.addListener("resize", function() {
			//resize the content to fit the window
			//label.setHeight(this.getHeight()-20);
			label.setWidth(this.getWidth()-20);
		}, this);
		// add the layout
		this.setLayout(new qx.ui.layout.Grow());
		
		//make it scrollable
		var scroller = new qx.ui.container.Scroll();
		this.add(scroller);
		
		//create container inside the scrolling container
		var content = new qx.ui.container.Composite(new qx.ui.layout.Flow()).set({
			allowShrinkY: false
		});
		scroller.add(content);

		//add the content into the window:
		content.add(label);
    }
});