/**
 * Games.js
 * right now it's just
 * A tic tac toe game
 */
qx.Class.define("qxDesktop.window.Games",
{
	extend : qx.ui.window.Window,

    construct : function()
    {
		this.base(arguments, "Tic Tac Toe", "resource/icon/16/categories/games.png");
		
		//layout defined:
		var Layout = new qx.ui.layout.Grid();
		//set row definitions
		Layout.setRowHeight(0, 80);
		Layout.setRowHeight(1, 80);
		Layout.setRowHeight(2, 80);
		Layout.setColumnWidth(0, 80);
		Layout.setColumnWidth(1, 80);
		Layout.setColumnWidth(2, 80);
		// add the layout
		this.setLayout(Layout);
		//add Labels to Display X or O
		var a,b,c,d,e,f,g,h,i = new qx.ui.basic.Label("*");
		a.addListener("click", function(e){
			if (a.value == "*") {
				a.setValue("X");
				
			}
		})

		this.add(a, {row: 0, column: 0});
		this.add(b, {row: 0, column: 1});
		this.add(c, {row: 0, column: 2});
		this.add(d, {row: 1, column: 0});
		this.add(e, {row: 1, column: 1});
		this.add(f, {row: 1, column: 2});
		this.add(g, {row: 2, column: 0});
		this.add(h, {row: 2, column: 1});
		this.add(i, {row: 2, column: 2});

    }
});