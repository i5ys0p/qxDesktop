/**
 * Lost tried to open a window it doesn't know
 */

qx.Class.define("qxDesktop.window.Lost",
{
	extend : qx.ui.window.Window,

    construct : function()
    {
    	this.base(arguments, "qxDesktop >> You Lost Bro?", "resource/icon/16/devices/camera-web.png");
    	//TODO: add a feature to show the user their own face in their web cam?
    }
});