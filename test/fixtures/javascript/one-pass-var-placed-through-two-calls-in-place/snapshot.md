## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10] ;[10,11] function[12,20] name[21,26] ([26,27] )[27,28] {[29,30] function[32,40] name[41,47] ([47,48] )[48,49] {[50,51] function[54,62] name[63,68] ([68,69] )[69,70] {[71,72] var[76,79] name[80,85] =[86,87] num[88,89] ;[89,90] while[94,99] ([100,101] name[101,108] .[108,109] name[109,112] ([112,113] name[113,118] )[118,119] &&[120,122] ++/--[123,125] name[125,130] </>/<=/>=[131,132] num[133,134] )[134,135] ;[135,136] }[139,140] name[143,148] ([148,149] num[149,150] )[150,151] ;[151,152] }[154,155] name[157,163] ([163,164] )[164,165] ;[165,166] function[168,176] name[177,181] ([181,182] )[182,183] {[184,185] return[188,194] ++/--[195,197] name[197,198] ;[198,199] }[201,202] var[204,207] name[208,209] =[210,211] name[212,216] ([216,217] )[217,218] ;[218,219] name[221,228] .[228,229] name[229,232] ([232,233] name[233,234] )[234,235] ;[235,236] }[237,238] name[239,244] ([244,245] num[245,246] )[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="b"
      init: Literal[8,10] value=10 raw="10"
  body[1]: FunctionDeclaration[12,238]
    id: Identifier[21,26] name="outer"
    body: BlockStatement[29,238]
      body[0]: FunctionDeclaration[32,155]
        id: Identifier[41,47] name="middle"
        body: BlockStatement[50,155]
          body[0]: FunctionDeclaration[54,140]
            id: Identifier[63,68] name="inner"
            body: BlockStatement[71,140]
              body[0]: VariableDeclaration[76,90] kind="var"
                declarations: VariableDeclarator[80,89]
                  id: Identifier[80,85] name="count"
                  init: Literal[88,89] value=2 raw="2"
              body[1]: WhileStatement[94,136]
                test: LogicalExpression[101,134] operator="&&"
                  left: CallExpression[101,119]
                    callee: MemberExpression[101,112]
                      object: Identifier[101,108] name="console"
                      property: Identifier[109,112] name="log"
                    arguments: Identifier[113,118] name="count"
                  right: BinaryExpression[123,134] operator=">"
                    left: UpdateExpression[123,130] prefix operator="--"
                      argument: Identifier[125,130] name="count"
                    right: Literal[133,134] value=0 raw="0"
                body: EmptyStatement[135,136]
          body[1]: ExpressionStatement[143,152]
            expression: CallExpression[143,151]
              callee: Identifier[143,148] name="inner"
              arguments: Literal[149,150] value=0 raw="0"
      body[1]: ExpressionStatement[157,166]
        expression: CallExpression[157,165]
          callee: Identifier[157,163] name="middle"
      body[2]: FunctionDeclaration[168,202]
        id: Identifier[177,181] name="late"
        body: BlockStatement[184,202]
          body: ReturnStatement[188,199]
            argument: UpdateExpression[195,198] prefix operator="--"
              argument: Identifier[197,198] name="b"
      body[3]: VariableDeclaration[204,219] kind="var"
        declarations: VariableDeclarator[208,218]
          id: Identifier[208,209] name="b"
          init: CallExpression[212,218]
            callee: Identifier[212,216] name="late"
      body[4]: ExpressionStatement[221,236]
        expression: CallExpression[221,235]
          callee: MemberExpression[221,232]
            object: Identifier[221,228] name="console"
            property: Identifier[229,232] name="log"
          arguments: Identifier[233,234] name="b"
  body[2]: ExpressionStatement[239,248]
    expression: CallExpression[239,247]
      callee: Identifier[239,244] name="outer"
      arguments: Literal[245,246] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var b = 10;
function outer() {
  function middle() {
    function inner() {
      var count = 2;
      while (console.log(count) && --count > 0) ;
    }
    inner(0);
  }
  middle();
  function late() {
    return --b;
  }
  var b = late();
  console.log(b);
}
outer(0);
```

## prints {"mode":"minify"}: code

```
var b=10;function outer(){function middle(){function inner(){var count=2;while(console.log(count)&&--count>0);}inner(0)}middle();function late(){return--b}var b=late();console.log(b)}outer(0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
(function(){for(var e=2;console.log(e)&&--e>0;);function n(){return--o}var o=n();console.log(o)})();
```

## prints {"mode":"copy"}: code

```
var b = 10;
function outer() {
	function middle() {
		function inner() {
			var count = 2;
			while (console.log(count) && --count > 0);
		}
		inner(0);
	}
	middle();
	function late() {
		return --b;
	}
	var b = late();
	console.log(b);
}
outer(0);

```
