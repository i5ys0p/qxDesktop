qx.Class.define("qxDesktop.window.Signup",
{
	extend : qx.ui.window.Window,
	
	construct : function()
	{
		this.base(arguments, "Sign Up : ALL FIELDS REQUIRED!", "resource/icon/22/actions/address-book-new.png");
		/* Container layout */
		var layout = new qx.ui.layout.Grid();
		this.setLayout(layout);
		layout.setRowFlex(0, 1);
		layout.setRowFlex(1, 1);
		layout.setRowFlex(2, 1);
		layout.setRowFlex(3, 1);
		layout.setRowFlex(4, 1);
		layout.setRowFlex(5, 1);
		layout.setRowFlex(6, 1);
		layout.setRowFlex(7, 1);
    	layout.setColumnFlex(0, 1);
		/* Text fields */
		var field1 = new qx.ui.form.TextField();
		field1.setRequired(true);
		field1.setPlaceholder("Username");
		var field2 = new qx.ui.form.PasswordField();
		field2.setRequired(true);
		field2.setPlaceholder("Password");
		var field3 = new qx.ui.form.PasswordField();
		field3.setRequired(true);
		field3.setPlaceholder("Verify Password");
		var field4 = new qx.ui.form.TextField();
		field4.setRequired(true);
		field4.setPlaceholder("Email Address");
		var field5 = new qx.ui.form.DateField();
		field5.setRequired(true);
		field5.setValue(new Date());
		field5.setEnabled(false);
		var field6 = new qx.ui.form.TextField();
		field6.setRequired(true);
		field6.setPlaceholder("Invitation Code");
		
		this.add(field1.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 0, column : 0});
		
		this.add(field2.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 1, column : 0});
		
		this.add(field3.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 2, column : 0});
		
		this.add(field4.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 3, column : 0});
		
		this.add(field5.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 4, column : 0});
		
		this.add(field6.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 6, column : 0});
		
		/* Button */
		var button1 = this.__okButton =  new qx.ui.form.Button("Authenticate");
		button1.setAllowStretchX(false);
		
		this.add(button1, {row : 7, column : 1});
		
		/* Check Box */
		var checkbox = new qx.ui.form.CheckBox("Yes I AGREE to the Terms, Conditions and Licensing");
		checkbox.setAllowStretchX(false);
		checkbox.setRequired(true);
		this.add(checkbox, {row : 5, column : 0});
		/* monitor input on username for unused name */
		
		/* monitor input on password for strong password */
		
		/* monitor input on verify password for match */
		
		/* check email for valid email address */
		
		/* check value of x for correct value */
		
		/* check birthdate for user to be 18+ */
		
		// create the manager
		this.__manager = new qx.ui.form.validation.Manager();
		this.__manager.add(checkbox);
		this.__manager.add(field1);
		//this.__manager.add(field2, qx.util.Validate.password('very weak'));
		//this.__manager.add(field3, qx.util.Validate.password('strong'));
		this.__manager.add(field4);
		this.__manager.add(field5);
		this.__manager.add(field6);
		/* Check input on click */
/*		button1.addListener("execute", function() {
			if (manager.validate()) {
				alert("Signups not permitted currently");
			}
		}, this);
*/		button1.addListener("execute", this.checkInput, this);
		
		/* Prepare effect as soon as the container is ready */
		//this.addListener("appear", this.__prepareEffect, this);
	},
	
	members :
	{
		__effect : null,
		__container : null,
		__okButton : null,
		__manager : null,
		
		checkInput : function()
		{
			if (this.__manager.validate())
			{
				
			}
			else
			{
				var handle = qxDesktop.functions.animation.Shake(this.getContentElement().getDomElement());
			}
			
		},
		
		__prepareEffect : function()
		{
			this.__effect = new qxDesktop.functions.animation.Shake(this.getContentElement().getDomElement());
		}
	},
	
	/*
	*****************************************************************************
	DESTRUCTOR
	*****************************************************************************
	*/
	
	destruct : function()
	{
		this._disposeObjects("__container", "__okButton", "__effect");
	}
});