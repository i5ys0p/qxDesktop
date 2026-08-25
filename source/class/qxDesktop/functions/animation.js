qx.Class.define("qxDesktop.functions.animation",
{
	extend : qxDesktop.Application,
	
	statics : 
	{
		Shake : function(el, d) //element, duration
		{
			if (!d)
			{
				d = 1000;
			}
			var animation = {}
				animation["duration"] = d;
				animation["keyFrames"] = {
			        0 : {translate: "0px"},
			        10 : {translate: "-10px"},
			        20 : {translate: "10px"},
			        30 : {translate: "-10px"},
			        40 : {translate: "10px"},
			        50 : {translate: "-10px"},
			        60 : {translate: "10px"},
			        70 : {translate: "-10px"},
			        80 : {translate: "10px"},
			        90 : {translate: "-10px"},
			        100 : {translate: "0px"}
				};
			return qx.bom.element.Animation.animate(el, animation);
			
		},
		
		Drop : function(el, d) //element, duration
		{
			if (!d) 
			{
				d = 1000;
			}
			var animation = {};
				animation["duration"] = d;
			return qx.bom.element.Animation.animate(el, animation);
		},
		
		Rotate : function(el, d)
		{
			if (!d)
			{
				d = 1000;
			}
			var animation = {};
				animation["duration"] = d;
				animation["keep"] = 100;
				animation["keyFrames"] = {
					0: {rotate: "0deg"},
					100: {rotate: "360deg"}
				};
			return qx.bom.element.Animation.animate(el, animation);
		}
	}

});