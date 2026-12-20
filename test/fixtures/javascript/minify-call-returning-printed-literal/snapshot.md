## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[38,41] name[42,43] =[44,45] [[46,47] num[47,51]=94 ,[51,52] num[53,57]=173 ][57,58] ;[58,59] var[62,65] name[66,67] =[68,69] num[70,71] ;[71,72] name[75,76] _=[77,79] name[80,81] [[81,82] num[82,83] ][83,84] ;[84,85] name[88,89] _=[90,93] num[94,95] ;[95,96] name[99,100] _=[101,103] name[104,105] [[105,106] num[106,107] ][107,108] ;[108,109] return[112,118] name[119,120] ;[120,121] }[123,124] var[126,129] name[130,137] =[138,139] ([140,141] function[141,149] ([150,151] )[151,152] {[153,154] var[157,160] name[161,162] =[163,164] num[165,166] ;[166,167] name[170,171] _=[172,174] num[175,176] ;[176,177] return[180,186] name[187,188] ;[188,189] }[191,192] )[192,193] ([193,194] )[194,195] ;[195,196] var[198,201] name[202,217] =[218,219] ([220,221] function[221,229] ([230,231] )[231,232] {[233,234] function[237,245] name[246,251] ([251,252] )[252,253] {[254,255] return[259,265] num[266,267] ;[267,268] }[271,272] return[275,281] name[282,287] ;[287,288] }[290,291] )[291,292] ([292,293] )[293,294] ;[294,295] name[297,304] .[304,305] name[305,308] ([308,309] name[309,315] ([315,316] )[316,317] .[317,318] name[318,326] ([326,327] num[327,329] )[329,330] ,[330,331] name[332,339] ,[339,340] name[341,356] ([356,357] )[357,358] )[358,359] ;[359,360] }[361,362] )[362,363] ([363,364] )[364,365] ;[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="module"
  body: ExpressionStatement[0,366]
    expression: CallExpression[0,365]
      callee: FunctionExpression[1,362]
        body: BlockStatement[13,362]
          body[0]: FunctionDeclaration[16,124]
            id: Identifier[25,31] name="packed"
            body: BlockStatement[34,124]
              body[0]: VariableDeclaration[38,59] kind="var"
                declarations: VariableDeclarator[42,58]
                  id: Identifier[42,43] name="a"
                  init: ArrayExpression[46,58]
                    elements[0]: Literal[47,51] value=94 raw="0x5e"
                    elements[1]: Literal[53,57] value=173 raw="0xad"
              body[1]: VariableDeclaration[62,72] kind="var"
                declarations: VariableDeclarator[66,71]
                  id: Identifier[66,67] name="b"
                  init: Literal[70,71] value=0 raw="0"
              body[2]: ExpressionStatement[75,85]
                expression: AssignmentExpression[75,84] operator="|="
                  left: Identifier[75,76] name="b"
                  right: MemberExpression[80,84] computed
                    object: Identifier[80,81] name="a"
                    property: Literal[82,83] value=0 raw="0"
              body[3]: ExpressionStatement[88,96]
                expression: AssignmentExpression[88,95] operator="<<="
                  left: Identifier[88,89] name="b"
                  right: Literal[94,95] value=8 raw="8"
              body[4]: ExpressionStatement[99,109]
                expression: AssignmentExpression[99,108] operator="|="
                  left: Identifier[99,100] name="b"
                  right: MemberExpression[104,108] computed
                    object: Identifier[104,105] name="a"
                    property: Literal[106,107] value=1 raw="1"
              body[5]: ReturnStatement[112,121]
                argument: Identifier[119,120] name="b"
          body[1]: VariableDeclaration[126,196] kind="var"
            declarations: VariableDeclarator[130,195]
              id: Identifier[130,137] name="inPlace"
              init: CallExpression[140,195]
                callee: FunctionExpression[141,192]
                  body: BlockStatement[153,192]
                    body[0]: VariableDeclaration[157,167] kind="var"
                      declarations: VariableDeclarator[161,166]
                        id: Identifier[161,162] name="c"
                        init: Literal[165,166] value=2 raw="2"
                    body[1]: ExpressionStatement[170,177]
                      expression: AssignmentExpression[170,176] operator="*="
                        left: Identifier[170,171] name="c"
                        right: Literal[175,176] value=3 raw="3"
                    body[2]: ReturnStatement[180,189]
                      argument: Identifier[187,188] name="c"
          body[2]: VariableDeclaration[198,295] kind="var"
            declarations: VariableDeclarator[202,294]
              id: Identifier[202,217] name="returnsFunction"
              init: CallExpression[220,294]
                callee: FunctionExpression[221,291]
                  body: BlockStatement[233,291]
                    body[0]: FunctionDeclaration[237,272]
                      id: Identifier[246,251] name="inner"
                      body: BlockStatement[254,272]
                        body: ReturnStatement[259,268]
                          argument: Literal[266,267] value=1 raw="1"
                    body[1]: ReturnStatement[275,288]
                      argument: Identifier[282,287] name="inner"
          body[3]: ExpressionStatement[297,360]
            expression: CallExpression[297,359]
              callee: MemberExpression[297,308]
                object: Identifier[297,304] name="console"
                property: Identifier[305,308] name="log"
              arguments[0]: CallExpression[309,330]
                callee: MemberExpression[309,326]
                  object: CallExpression[309,317]
                    callee: Identifier[309,315] name="packed"
                  property: Identifier[318,326] name="toString"
                arguments: Literal[327,329] value=16 raw="16"
              arguments[1]: Identifier[332,339] name="inPlace"
              arguments[2]: CallExpression[341,358]
                callee: Identifier[341,356] name="returnsFunction"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function packed() {
      var a = [94, 173];
      var b = 0;
      b |= a[0];
      b <<= 8;
      b |= a[1];
      return b;
    }
    var inPlace =
      function () {
        var c = 2;
        c *= 3;
        return c;
      }();
    var returnsFunction =
      function () {
        function inner() {
          return 1;
        }
        return inner;
      }();
    console.log(packed().toString(16), inPlace, returnsFunction());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function packed(){var a=[94,173];var b=0;b|=a[0];b<<=8;b|=a[1];return b}var inPlace=function(){var c=2;c*=3;return c}();var returnsFunction=function(){function inner(){return 1}return inner}();console.log(packed().toString(16),inPlace,returnsFunction())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var inPlace=6,returnsFunction=function(){return 1};console.log("5ead",inPlace,returnsFunction())}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){var inPlace=6,returnsFunction=function(){return 1};console.log("5ead",inPlace,returnsFunction())}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function packed() {
		var a = [0x5e, 0xad];
		var b = 0;
		b |= a[0];
		b <<= 8;
		b |= a[1];
		return b;
	}
	var inPlace = (function () {
		var c = 2;
		c *= 3;
		return c;
	})();
	var returnsFunction = (function () {
		function inner() {
			return 1;
		}
		return inner;
	})();
	console.log(packed().toString(16), inPlace, returnsFunction());
})();

```
