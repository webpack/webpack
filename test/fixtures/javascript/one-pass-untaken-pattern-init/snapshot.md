## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] if[23,25] ([26,27] false[27,32] )[32,33] {[34,35] var[38,41] [[42,43] ,[43,44] ,[45,46] name[47,48] ][48,49] =[50,51] [[52,53] num[53,54] ,[54,55] num[56,57] ,[57,58] num[59,60] ][60,61] ,[61,62] {[66,67] name[68,69] }[70,71] =[72,73] {[74,75] name[76,77] :[77,78] num[79,80] }[81,82] ,[82,83] name[87,88] =[89,90] num[91,92] ,[92,93] [[97,98] name[98,99] ][99,100] =[101,102] [[103,104] ][104,105] ;[105,106] }[108,109] name[111,118] .[118,119] name[119,122] ([122,123] name[123,124] ,[124,125] name[126,127] ,[127,128] name[129,130] ,[130,131] name[132,133] )[133,134] ;[134,135] }[136,137] name[138,146] ([146,147] )[147,148] ;[148,149] function[151,159] name[160,168] ([168,169] )[169,170] {[171,172] if[174,176] ([177,178] num[178,179] )[179,180] {[181,182] var[185,188] {[189,190] name[191,192] =[193,194] num[195,196] }[197,198] =[199,200] {[201,202] }[202,203] ;[203,204] }[206,207] else[208,212] {[213,214] var[217,220] name[221,222] =[223,224] num[225,226] ;[226,227] }[229,230] name[232,239] .[239,240] name[240,243] ([243,244] typeof[244,250] name[251,252] ,[252,253] name[254,255] )[255,256] ;[256,257] }[258,259] name[260,268] ([268,269] )[269,270] ;[270,271] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: FunctionDeclaration[0,137]
    id: Identifier[9,17] name="patterns"
    body: BlockStatement[20,137]
      body[0]: IfStatement[23,109]
        test: Literal[27,32] value=false raw="false"
        consequent: BlockStatement[34,109]
          body: VariableDeclaration[38,106] kind="var"
            declarations[0]: VariableDeclarator[42,61]
              id: ArrayPattern[42,49]
                elements[0]: null
                elements[1]: null
                elements[2]: Identifier[47,48] name="b"
              init: ArrayExpression[52,61]
                elements[0]: Literal[53,54] value=1 raw="1"
                elements[1]: Literal[56,57] value=2 raw="2"
                elements[2]: Literal[59,60] value=3 raw="3"
            declarations[1]: VariableDeclarator[66,82]
              id: ObjectPattern[66,71]
                properties: Property[68,69] shorthand kind="init"
                  key: Identifier[68,69] name="c"
                  value: Identifier[68,69] name="c"
              init: ObjectExpression[74,82]
                properties: Property[76,80] kind="init"
                  key: Identifier[76,77] name="c"
                  value: Literal[79,80] value=1 raw="1"
            declarations[2]: VariableDeclarator[87,92]
              id: Identifier[87,88] name="a"
              init: Literal[91,92] value=1 raw="1"
            declarations[3]: VariableDeclarator[97,105]
              id: ArrayPattern[97,100]
                elements: Identifier[98,99] name="d"
              init: ArrayExpression[103,105]
      body[1]: ExpressionStatement[111,135]
        expression: CallExpression[111,134]
          callee: MemberExpression[111,122]
            object: Identifier[111,118] name="console"
            property: Identifier[119,122] name="log"
          arguments[0]: Identifier[123,124] name="a"
          arguments[1]: Identifier[126,127] name="b"
          arguments[2]: Identifier[129,130] name="c"
          arguments[3]: Identifier[132,133] name="d"
  body[1]: ExpressionStatement[138,149]
    expression: CallExpression[138,148]
      callee: Identifier[138,146] name="patterns"
  body[2]: FunctionDeclaration[151,259]
    id: Identifier[160,168] name="defaults"
    body: BlockStatement[171,259]
      body[0]: IfStatement[174,230]
        test: Literal[178,179] value=0 raw="0"
        consequent: BlockStatement[181,207]
          body: VariableDeclaration[185,204] kind="var"
            declarations: VariableDeclarator[189,203]
              id: ObjectPattern[189,198]
                properties: Property[191,196] shorthand kind="init"
                  key: Identifier[191,192] name="x"
                  value: AssignmentPattern[191,196]
                    left: Identifier[191,192] name="x"
                    right: Literal[195,196] value=1 raw="1"
              init: ObjectExpression[201,203]
        alternate: BlockStatement[213,230]
          body: VariableDeclaration[217,227] kind="var"
            declarations: VariableDeclarator[221,226]
              id: Identifier[221,222] name="y"
              init: Literal[225,226] value=2 raw="2"
      body[1]: ExpressionStatement[232,257]
        expression: CallExpression[232,256]
          callee: MemberExpression[232,243]
            object: Identifier[232,239] name="console"
            property: Identifier[240,243] name="log"
          arguments[0]: UnaryExpression[244,252] prefix operator="typeof"
            argument: Identifier[251,252] name="x"
          arguments[1]: Identifier[254,255] name="y"
  body[3]: ExpressionStatement[260,271]
    expression: CallExpression[260,270]
      callee: Identifier[260,268] name="defaults"
```

## prints {"mode":"beautify"}: code

```
function patterns() {
  if (false) {
    var [, , b] = [1, 2, 3], { c } = { c: 1 }, a = 1, [d] = [];
  }
  console.log(a, b, c, d);
}
patterns();
function defaults() {
  if (0) {
    var { x = 1 } = {};
  } else {
    var y = 2;
  }
  console.log(typeof x, y);
}
defaults();
```

## prints {"mode":"minify"}: code

```
function patterns(){if(false){var[,,b]=[1,2,3],{c}={c:1},a=1,[d]=[]}console.log(a,b,c,d)}patterns();function defaults(){if(0){var{x=1}={}}else{var y=2}console.log(typeof x,y)}defaults();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function(){console.log(void 0,void 0,void 0,void 0)})();var y=2;console.log("undefined",y);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function patterns(){console.log(void 0,void 0,void 0,void 0)}patterns();function defaults(){var y=2;console.log("undefined",y)}defaults();
```

## prints {"mode":"copy"}: code

```
function patterns() {
	if (false) {
		var [, , b] = [1, 2, 3],
			{ c } = { c: 1 },
			a = 1,
			[d] = [];
	}
	console.log(a, b, c, d);
}
patterns();

function defaults() {
	if (0) {
		var { x = 1 } = {};
	} else {
		var y = 2;
	}
	console.log(typeof x, y);
}
defaults();

```
