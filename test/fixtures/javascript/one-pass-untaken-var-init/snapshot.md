## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] }[43,44] if[45,47] ([48,49] num[49,50] )[50,51] {[52,53] var[55,58] name[59,60] =[61,62] num[63,64] ;[64,65] }[66,67] else[68,72] name[73,76] ([76,77] name[77,78] )[78,79] ;[79,80] function[81,89] name[90,96] ([96,97] )[97,98] {[99,100] if[102,104] ([105,106] !/~[106,107] num[107,108] )[108,109] var[110,113] name[114,115] =[116,117] num[118,119] ,[119,120] name[121,122] =[123,124] num[125,126] ;[126,127] if[129,131] ([132,133] void[133,137] num[138,139] )[139,140] var[141,144] name[145,146] =[147,148] num[149,150] ;[150,151] if[153,155] ([156,157] num[157,158] )[158,159] name[160,163] ([163,164] name[164,165] )[165,166] ;[166,167] else[169,173] {[174,175] var[178,181] name[182,183] =[184,185] name[186,189] ([189,190] num[190,191] )[191,192] ;[192,193] }[195,196] return[198,204] [[205,206] name[206,207] ,[207,208] name[209,210] ,[210,211] name[212,213] ,[213,214] name[215,216] ][216,217] ;[217,218] }[219,220] name[221,228] .[228,229] name[229,232] ([232,233] name[233,239] ([239,240] )[240,241] )[241,242] ;[242,243] function[244,252] name[253,260] ([260,261] )[261,262] {[263,264] function[266,274] name[275,279] ([279,280] )[280,281] {[282,283] return[286,292] name[293,294] ;[294,295] }[297,298] name[300,303] ([303,304] name[304,308] ([308,309] )[309,310] )[310,311] ;[311,312] if[314,316] ([317,318] num[318,319] )[319,320] {[321,322] var[325,328] name[329,330] =[331,332] num[333,334] ;[334,335] }[337,338] else[339,343] name[344,345] =[346,347] num[348,349] ;[349,350] name[352,355] ([355,356] name[356,357] )[357,358] ;[358,359] }[360,361] name[362,369] ([369,370] )[370,371] ;[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,12] name="use"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,44]
      body: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
  body[1]: IfStatement[45,80]
    test: Literal[49,50] value=0 raw="0"
    consequent: BlockStatement[52,67]
      body: VariableDeclaration[55,65] kind="var"
        declarations: VariableDeclarator[59,64]
          id: Identifier[59,60] name="k"
          init: Literal[63,64] value=1 raw="1"
    alternate: ExpressionStatement[73,80]
      expression: CallExpression[73,79]
        callee: Identifier[73,76] name="use"
        arguments: Identifier[77,78] name="k"
  body[2]: FunctionDeclaration[81,220]
    id: Identifier[90,96] name="inside"
    body: BlockStatement[99,220]
      body[0]: IfStatement[102,127]
        test: UnaryExpression[106,108] prefix operator="!"
          argument: Literal[107,108] value=1 raw="1"
        consequent: VariableDeclaration[110,127] kind="var"
          declarations[0]: VariableDeclarator[114,119]
            id: Identifier[114,115] name="a"
            init: Literal[118,119] value=1 raw="1"
          declarations[1]: VariableDeclarator[121,126]
            id: Identifier[121,122] name="b"
            init: Literal[125,126] value=2 raw="2"
      body[1]: IfStatement[129,151]
        test: UnaryExpression[133,139] prefix operator="void"
          argument: Literal[138,139] value=0 raw="0"
        consequent: VariableDeclaration[141,151] kind="var"
          declarations: VariableDeclarator[145,150]
            id: Identifier[145,146] name="c"
            init: Literal[149,150] value=3 raw="3"
      body[2]: IfStatement[153,196]
        test: Literal[157,158] value=1 raw="1"
        consequent: ExpressionStatement[160,167]
          expression: CallExpression[160,166]
            callee: Identifier[160,163] name="use"
            arguments: Identifier[164,165] name="d"
        alternate: BlockStatement[174,196]
          body: VariableDeclaration[178,193] kind="var"
            declarations: VariableDeclarator[182,192]
              id: Identifier[182,183] name="d"
              init: CallExpression[186,192]
                callee: Identifier[186,189] name="use"
                arguments: Literal[190,191] value=4 raw="4"
      body[3]: ReturnStatement[198,218]
        argument: ArrayExpression[205,217]
          elements[0]: Identifier[206,207] name="a"
          elements[1]: Identifier[209,210] name="b"
          elements[2]: Identifier[212,213] name="c"
          elements[3]: Identifier[215,216] name="d"
  body[3]: ExpressionStatement[221,243]
    expression: CallExpression[221,242]
      callee: MemberExpression[221,232]
        object: Identifier[221,228] name="console"
        property: Identifier[229,232] name="log"
      arguments: CallExpression[233,241]
        callee: Identifier[233,239] name="inside"
  body[4]: FunctionDeclaration[244,361]
    id: Identifier[253,260] name="written"
    body: BlockStatement[263,361]
      body[0]: FunctionDeclaration[266,298]
        id: Identifier[275,279] name="read"
        body: BlockStatement[282,298]
          body: ReturnStatement[286,295]
            argument: Identifier[293,294] name="w"
      body[1]: ExpressionStatement[300,312]
        expression: CallExpression[300,311]
          callee: Identifier[300,303] name="use"
          arguments: CallExpression[304,310]
            callee: Identifier[304,308] name="read"
      body[2]: IfStatement[314,350]
        test: Literal[318,319] value=0 raw="0"
        consequent: BlockStatement[321,338]
          body: VariableDeclaration[325,335] kind="var"
            declarations: VariableDeclarator[329,334]
              id: Identifier[329,330] name="w"
              init: Literal[333,334] value=1 raw="1"
        alternate: ExpressionStatement[344,350]
          expression: AssignmentExpression[344,349] operator="="
            left: Identifier[344,345] name="w"
            right: Literal[348,349] value=2 raw="2"
      body[3]: ExpressionStatement[352,359]
        expression: CallExpression[352,358]
          callee: Identifier[352,355] name="use"
          arguments: Identifier[356,357] name="w"
  body[5]: ExpressionStatement[362,372]
    expression: CallExpression[362,371]
      callee: Identifier[362,369] name="written"
```

## prints {"mode":"beautify"}: code

```
function use(value) {
  console.log(value);
}
if (0) {
  var k = 1;
} else use(k);
function inside() {
  if (!1) var a = 1, b = 2;
  if (void 0) var c = 3;
  if (1) use(d); else {
    var d = use(4);
  }
  return [a, b, c, d];
}
console.log(inside());
function written() {
  function read() {
    return w;
  }
  use(read());
  if (0) {
    var w = 1;
  } else w = 2;
  use(w);
}
written();
```

## prints {"mode":"minify"}: code

```
function use(value){console.log(value)}if(0){var k=1}else use(k);function inside(){if(!1)var a=1,b=2;if(void 0)var c=3;if(1)use(d);else{var d=use(4)}return[a,b,c,d]}console.log(inside());function written(){function read(){return w}use(read());if(0){var w=1}else w=2;use(w)}written();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function use(value){console.log(value)}use(void 0),console.log(function(){use(d);var d;return[void 0,void 0,void 0,d]}()),function(){use(w);if(0)var w;else w=2;use(w)}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function use(value){console.log(value)}use(k);var k;function inside(){use(d);var d;return[void 0,void 0,void 0,d]}console.log(inside());function written(){use(w);if(0)var w;else w=2;use(w)}written();
```

## prints {"mode":"copy"}: code

```
function use(value) {
	console.log(value);
}
if (0) {
	var k = 1;
} else use(k);
function inside() {
	if (!1) var a = 1, b = 2;
	if (void 0) var c = 3;
	if (1) use(d);
	else {
		var d = use(4);
	}
	return [a, b, c, d];
}
console.log(inside());
function written() {
	function read() {
		return w;
	}
	use(read());
	if (0) {
		var w = 1;
	} else w = 2;
	use(w);
}
written();

```
