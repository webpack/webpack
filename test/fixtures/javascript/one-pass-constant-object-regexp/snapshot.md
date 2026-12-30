## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] var[31,34] name[35,36] =[37,38] {[39,40] name[41,42] :[42,43] num[44,45] }[46,47] ;[47,48] return[51,57] ([58,59] name[59,60] .[60,61] name[61,62] =[63,64] regexp[65,70|66,69]=/foo/ )[70,71] ,[71,72] ([73,74] name[74,75] .[75,76] name[76,77] =[78,79] string[80,85|81,84]="bar" )[85,86] ;[86,87] }[89,90] )[90,91] ([91,92] )[92,93] )[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] ([111,112] function[112,120] ([121,122] )[122,123] {[124,125] var[128,131] name[132,133] =[134,135] {[136,137] name[138,139] :[139,140] regexp[141,145|142,143|144,145]=/a/g ,[145,146] name[147,148] :[148,149] string[150,153|151,152]="x" }[154,155] ;[155,156] return[159,165] name[166,167] .[167,168] name[168,169] +/-[170,171] name[172,173] .[173,174] name[174,175] ;[175,176] }[178,179] )[179,180] ([180,181] )[181,182] )[183,184] ;[184,185] name[186,193] .[193,194] name[194,197] ([197,198] ([200,201] function[201,209] ([210,211] )[211,212] {[213,214] var[217,220] name[221,222] =[223,224] {[225,226] name[227,228] :[228,229] regexp[230,234|231,232|233,234]=/a/g ,[234,235] name[236,237] :[237,238] string[239,242|240,241]="x" }[243,244] ;[244,245] name[248,249] .[249,250] name[250,251] .[251,252] name[252,261] =[262,263] num[264,265] ;[265,266] return[269,275] name[276,277] .[277,278] name[278,279] +/-[280,281] name[282,283] .[283,284] name[284,285] .[285,286] name[286,295] ;[295,296] }[298,299] )[299,300] ([300,301] )[301,302] )[303,304] ;[304,305] end=306
```

## parses: tree

```
Program[0,306] sourceType="module"
  body[0]: ExpressionStatement[0,96]
    expression: CallExpression[0,95]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[14,93]
        callee: FunctionExpression[15,90]
          body: BlockStatement[27,90]
            body[0]: VariableDeclaration[31,48] kind="var"
              declarations: VariableDeclarator[35,47]
                id: Identifier[35,36] name="o"
                init: ObjectExpression[39,47]
                  properties: Property[41,45] kind="init"
                    key: Identifier[41,42] name="p"
                    value: Literal[44,45] value=3 raw="3"
            body[1]: ReturnStatement[51,87]
              argument: SequenceExpression[58,86]
                expressions[0]: AssignmentExpression[59,70] operator="="
                  left: MemberExpression[59,62]
                    object: Identifier[59,60] name="o"
                    property: Identifier[61,62] name="q"
                  right: Literal[65,70] raw="/foo/"
                expressions[1]: AssignmentExpression[74,85] operator="="
                  left: MemberExpression[74,77]
                    object: Identifier[74,75] name="o"
                    property: Identifier[76,77] name="r"
                  right: Literal[80,85] value="bar" raw="\"bar\""
  body[1]: ExpressionStatement[97,185]
    expression: CallExpression[97,184]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: CallExpression[111,182]
        callee: FunctionExpression[112,179]
          body: BlockStatement[124,179]
            body[0]: VariableDeclaration[128,156] kind="var"
              declarations: VariableDeclarator[132,155]
                id: Identifier[132,133] name="o"
                init: ObjectExpression[136,155]
                  properties[0]: Property[138,145] kind="init"
                    key: Identifier[138,139] name="q"
                    value: Literal[141,145] raw="/a/g"
                  properties[1]: Property[147,153] kind="init"
                    key: Identifier[147,148] name="r"
                    value: Literal[150,153] value="x" raw="\"x\""
            body[1]: ReturnStatement[159,176]
              argument: BinaryExpression[166,175] operator="+"
                left: MemberExpression[166,169]
                  object: Identifier[166,167] name="o"
                  property: Identifier[168,169] name="r"
                right: MemberExpression[172,175]
                  object: Identifier[172,173] name="o"
                  property: Identifier[174,175] name="r"
  body[2]: ExpressionStatement[186,305]
    expression: CallExpression[186,304]
      callee: MemberExpression[186,197]
        object: Identifier[186,193] name="console"
        property: Identifier[194,197] name="log"
      arguments: CallExpression[200,302]
        callee: FunctionExpression[201,299]
          body: BlockStatement[213,299]
            body[0]: VariableDeclaration[217,245] kind="var"
              declarations: VariableDeclarator[221,244]
                id: Identifier[221,222] name="o"
                init: ObjectExpression[225,244]
                  properties[0]: Property[227,234] kind="init"
                    key: Identifier[227,228] name="q"
                    value: Literal[230,234] raw="/a/g"
                  properties[1]: Property[236,242] kind="init"
                    key: Identifier[236,237] name="r"
                    value: Literal[239,242] value="x" raw="\"x\""
            body[1]: ExpressionStatement[248,266]
              expression: AssignmentExpression[248,265] operator="="
                left: MemberExpression[248,261]
                  object: MemberExpression[248,251]
                    object: Identifier[248,249] name="o"
                    property: Identifier[250,251] name="q"
                  property: Identifier[252,261] name="lastIndex"
                right: Literal[264,265] value=1 raw="1"
            body[2]: ReturnStatement[269,296]
              argument: BinaryExpression[276,295] operator="+"
                left: MemberExpression[276,279]
                  object: Identifier[276,277] name="o"
                  property: Identifier[278,279] name="r"
                right: MemberExpression[282,295]
                  object: MemberExpression[282,285]
                    object: Identifier[282,283] name="o"
                    property: Identifier[284,285] name="q"
                  property: Identifier[286,295] name="lastIndex"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    var o = { p: 3 };
    return o.q = /foo/, o.r = "bar";
  }()
);
console.log(
  function () {
    var o = { q: /a/g, r: "x" };
    return o.r + o.r;
  }()
);
console.log(
  function () {
    var o = { q: /a/g, r: "x" };
    o.q.lastIndex = 1;
    return o.r + o.q.lastIndex;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(){var o={p:3};return o.q=/foo/,o.r="bar"}());console.log(function(){var o={q:/a/g,r:"x"};return o.r+o.r}());console.log(function(){var o={q:/a/g,r:"x"};o.q.lastIndex=1;return o.r+o.q.lastIndex}());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){var o={p:3};return o.q=/foo/,o.r="bar"}()),console.log("xx"),console.log(function(){var o_q_=/a/g;o_q_.lastIndex=1;return"x"+o_q_.lastIndex}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(function(){var o={p:3};return o.q=/foo/,o.r="bar"}()),console.log("xx"),console.log(function(){var o_q_=/a/g;o_q_.lastIndex=1;return"x"+o_q_.lastIndex}());
```

## prints {"mode":"copy"}: code

```
console.log(
	(function () {
		var o = { p: 3 };
		return (o.q = /foo/), (o.r = "bar");
	})()
);
console.log(
	(function () {
		var o = { q: /a/g, r: "x" };
		return o.r + o.r;
	})()
);
console.log(
	(function () {
		var o = { q: /a/g, r: "x" };
		o.q.lastIndex = 1;
		return o.r + o.q.lastIndex;
	})()
);

```
