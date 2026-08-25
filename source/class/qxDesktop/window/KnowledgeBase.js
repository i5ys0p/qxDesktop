/**
 * Games.js
 * right now it's just
 * A tic tac toe game
 */
qx.Class.define("qxDesktop.window.KnowledgeBase",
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
		var square = new Array();
		var row = 0;
		var col = 0;
		var pattern = 0;
		var rotation = 0;
		for (var pos = 0; pos < 9; pos++) {
			square[pos] = new qx.ui.basic.Label("*").set({
		        decorator: "main",
		        font : new qx.bom.Font(28, ["Verdana", "sans-serif"])
		      });
		      
			square[pos].addListener("click", function(e){
				if (this.getValue() == "*") {
					this.setValue("X");	
				}
			});
			if (col == 3) {
				++row;
				col = 0;
			}
			this.add(square[pos], {row: row, column: col});
			++col;
			square[pos].addListener("changeValue", function(e){
				var x = 0;
	    		var o = 0;
	    		for (var i = 0; i < 9; i++) {
	    			if (square[i].getValue() == "X") {
	        			++x;
	        		} else if (square[i].getValue() == "O") {
	        			++o;
	        		}
	    		}
	    		if (x > o) {
	    			//computer's turn
	    			switch (x) {
	    			case 1:
	    				//Determine one of 3 patterns 
	    				//Corner (1), Side  (2) or Middle (3) set pattern number and rotation
	    				for (i = 0; i < 10; i++) {
	    					if (square[i].getValue() == "X") {
	    						//TODO: once you find one here exit the for by making i = 10
	    						switch (i) {
	    						case 0:
	    							//set square[4] to O as in the letter o
	    							square[4].setValue('O');
	    							//set pattern to 1
	    							//set rotation to 0 (rotation is 0,1,2 or 3)
	    							pattern = 1;
	    							rotation = 0;
	    							i = 10;
	    							break;
	    						case 1:
	    							//set square[0] to O as in the letter o
	    							square[0].setValue('O');
	    							//set pattern to 2
	    							//set rotation to 0
	    							pattern = 2;
	    							rotation = 0;
	    							i = 10;
	    							break;
	    						case 2:
	    							//set square[4] to O as in the letter o
	    							square[4].setValue('O');
	    							//set pattern to 1
	    							//set rotation to 1
	    							pattern = 1;
	    							rotation = 1;
	    							i = 10;
	    							break;
	    						case 3:
	    							//set square[0] to O as in the letter o
	    							square[0].setValue('O');
	    							//set pattern to 2
	    							//set rotation to 3
	    							pattern = 2;
	    							rotation = 3;
	    							i = 10;
	    							break;
	    						case 4:
	    							//set square[0] to O as in the letter o
	    							square[0].setValue('O');
	    							//set pattern to 3
	    							//set rotation to 0
	    							pattern = 3;
	    							rotation = 0;
	    							i = 10;
	    							break;
	    						case 5:
	    							//set square[0] to O as in the letter o
	    							square[0].setValue('O');
	    							//set pattern to 2
	    							//set rotation to 1
	    							pattern = 2;
	    							rotation = 1;
	    							i = 10;
	    							break;
	    						case 6:
	    							//set square[4] to O as in the letter o
	    							square[4].setValue('O');
	    							//set pattern to 1
	    							//set rotation to 3
	    							pattern = 1;
	    							rotation = 3;
	    							i = 10;
	    							break;
	    						case 7:
	    							//set square[0] to O as in the letter o
	    							square[0].setValue('O');
	    							//set pattern to 2
	    							//set rotation to 2
	    							pattern = 2;
	    							rotation = 2;
	    							i = 10;
	    							break;
	    						case 8:
	    							//set square[4] to O as in the letter o
	    							square[4].setValue('O');
	    							//set pattern to 1
	    							//set rotation to 2
	    							pattern = 1;
	    							rotation = 2;
	    							i = 10;
	    							break;
	    						}
	    					}
	    				}
	    				break;
	    			case 2:
	    				//Look at pattern and rotation
	    				//Position 0 (upper left corner after rotation) is always taken on this turn 
	    				//Position 1 is taken only by X not by O
	    				//Position 4 is taken by either X or O oppsotie of Position 0
	    				//loop the following based on rotation and pattern to set the next move
	    				for (i = 0; i < 10; i++) {
	    					if (square[i].getValue() == "O") {
	    						//based on rotation and pattern you should now know where to play your move
	    						//and exit the for loop with i = 10
	    						//if plat matches pattern need to check the other possibilites as duplicate
	    						switch (i) {
	    						case 0:
	    							for (var z = 0; z < 10; z++) {
	    								switch (rotation) {
	    								case 0:
	    									break;
	    								case 1:
	    									break;
	    								case 2:
	    									break;
	    								case 3:
	    									break;
	    								}
	    							}
	    							break;
	    						case 4:
	    							for (var z = 0; z < 10; z++) {
	    								switch (rotation) {
	    								case 0:
	    									if (z !== 0 && square[z].getValue() == "X") {
	    										switch (z) {
	    										case 1:
	    										case 7:
	    											square[z + 1].setValue('O');
	    											break;
	    										case 2:
	    										case 8:
	    											square[z - 1].setValue['0'];
	    											break;
	    										case 3:
	    										case 5:
	    											square[z + 3].setValue['O'];
	    											break;
	    										case 6:
	    											square[z - 3].setValue['O'];
	    											break;
	    										}
	    										i = 10;
	    										z = 10;
	    										//alert('Z = ' + z)
	    									}
	    									break;
	    								case 1:
	    									if (z !== 2 && square[z].getValue() == 'X') {
	    										switch (z) {
	    										case 1:
	    										case 7:
	    											square[z - 1].setValue('O');
	    											break;
	    										case 0:
	    										case 6:
	    											square[z + 1].setValue['0'];
	    											break;
	    										case 3:
	    										case 8:
	    											square[z - 3].setValue['O'];
	    											break;
	    										case 5:
	    											square[z + 3].setValue['O'];
	    											break;
	    										}
	    										i = 10;
	    										z = 10;
	    									}
	    									break;
	    								case 2:
	    									if (z !== 8 && square[z].getValue() == 'X') {
	    										switch (z) {
	    										case 6:
	    										case 0:
	    											square[z + 1].setValue('O');
	    											break;
	    										case 1:
	    										case 7:
	    											square[z - 1].setValue['0'];
	    											break;
	    										case 3:
	    										case 2:
	    											square[z + 3].setValue['O'];
	    											break;
	    										case 5:
	    											square[z - 3].setValue['O'];
	    											break;
	    										}
	    										i = 10;
	    										z = 10;
	    									}
	    									break;
	    								case 3:
	    									if (z !== 6 && square[z].getValue() == 'X') {
	    										switch (z) {
	    										case 1:
	    										case 8:
	    											square[z - 1].setValue('O');
	    											break;
	    										case 2:
	    										case 7:
	    											square[z + 1].setValue['0'];
	    											break;
	    										case 3:
	    										case 5:
	    											square[z - 3].setValue['O'];
	    											break;
	    										case 0:
	    											square[z + 3].setValue['O'];
	    											break;
	    										}
	    										i = 10;
	    										z = 10;
	    									}
	    									break;
	    								}
	    							}
	    							break;
	    						}
	    					}
	    				}
	    				break;
	    			}
	    					//TODO the error here is don't go 9 nested if statements. Use the x and o values to make a decision on a loop.
	    					//I already know I made certain decisions. So use the first rules
	    					//to narrow the field
	    					//if X is in the coner I go for then I know the O is in the middle:
	    					////so you check the middle first every turn
	    					//on first turn choose first available corner if middle empty.
	    					//on second turn if middle is available choose 
	    					
	    					//on third turn if first turn had a corner:
	    					//
	    					//en thdrd tirn df first tirn hod thu mdddlu;
	    		}
			});
		}
		
    }
});