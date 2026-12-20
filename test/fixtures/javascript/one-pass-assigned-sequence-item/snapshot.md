## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,28] ,[28,29] name[30,31] )[31,32] {[33,34] name[36,37] =[38,39] ([40,41] name[41,42] ,[42,43] name[44,45] +/-[46,47] num[48,49] )[49,50] ;[50,51] var[53,56] name[57,58] =[59,60] {[61,62] name[63,68] :[68,69] num[70,71] }[72,73] ;[73,74] name[76,77] .[77,78] name[78,83] =[84,85] ([86,87] name[87,88] ,[88,89] name[90,91] *[92,93] num[94,95] )[95,96] ;[96,97] var[99,102] name[103,108] =[109,110] ([111,112] name[112,113] ,[113,114] function[115,123] ([124,125] )[125,126] {[127,128] }[128,129] )[129,130] ;[130,131] var[133,136] name[137,143] =[144,145] {[146,147] name[148,153] :[153,154] ([155,156] name[156,157] ,[157,158] name[159,160] +/-[161,162] num[163,164] )[164,165] ,[165,166] name[167,171] :[171,172] [[173,174] ...[174,177] ([177,178] name[178,179] ,[179,180] name[181,182] </>/<=/>=[183,184] num[185,186] ?[187,188] [[189,190] num[190,191] ][191,192] :[193,194] [[195,196] num[196,197] ][197,198] )[198,199] ][199,200] }[201,202] ;[202,203] name[205,212] .[212,213] name[213,216] ([216,217] name[217,218] ,[218,219] name[220,221] ,[221,222] name[223,228] .[228,229] name[229,233] ,[233,234] name[235,241] .[241,242] name[242,247] ,[247,248] name[249,255] .[255,256] name[256,260] ,[260,261] `[262,263] template[263,263] ${[263,265] ([265,266] name[266,267] ,[267,268] name[269,270] /[271,272] num[273,274] )[274,275] }[275,276] template[276,276] `[276,277] )[277,278] ;[278,279] return[281,287] ([288,289] name[289,293] ,[293,294] name[295,296] +/-[297,298] num[299,300] )[300,301] ;[301,302] }[303,304] name[305,312] .[312,313] name[313,316] ([316,317] name[317,320] ([320,321] num[321,322] ,[322,323] num[324,325] )[325,326] ,[326,327] name[328,331] ([331,332] num[332,333] ,[333,334] num[335,336] )[336,337] )[337,338] ;[338,339] function[340,348] name[349,356] ([356,357] name[357,358] )[358,359] {[360,361] try[363,366] {[367,368] name[371,372] =[373,374] ([375,376] name[376,386] ,[386,387] name[388,389] +/-[390,391] num[392,393] )[393,394] ;[394,395] }[397,398] catch[399,404] ([405,406] name[406,411] )[411,412] {[413,414] name[417,424] .[424,425] name[425,428] ([428,429] name[429,434] .[434,435] name[435,439] )[439,440] ;[440,441] }[443,444] return[446,452] name[453,454] ;[454,455] }[456,457] name[458,465] .[465,466] name[466,469] ([469,470] name[470,477] ([477,478] num[478,479] )[479,480] )[480,481] ;[481,482] end=483
```

## parses: tree

```
Program[0,483] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="held"
      init: Literal[11,12] value=1 raw="1"
  body[1]: FunctionDeclaration[14,304]
    id: Identifier[23,26] name="run"
    params[0]: Identifier[27,28] name="a"
    params[1]: Identifier[30,31] name="b"
    body: BlockStatement[33,304]
      body[0]: ExpressionStatement[36,51]
        expression: AssignmentExpression[36,50] operator="="
          left: Identifier[36,37] name="a"
          right: SequenceExpression[41,49]
            expressions[0]: Identifier[41,42] name="b"
            expressions[1]: BinaryExpression[44,49] operator="+"
              left: Identifier[44,45] name="a"
              right: Literal[48,49] value=4 raw="4"
      body[1]: VariableDeclaration[53,74] kind="var"
        declarations: VariableDeclarator[57,73]
          id: Identifier[57,58] name="c"
          init: ObjectExpression[61,73]
            properties: Property[63,71] kind="init"
              key: Identifier[63,68] name="value"
              value: Literal[70,71] value=0 raw="0"
      body[2]: ExpressionStatement[76,97]
        expression: AssignmentExpression[76,96] operator="="
          left: MemberExpression[76,83]
            object: Identifier[76,77] name="c"
            property: Identifier[78,83] name="value"
          right: SequenceExpression[87,95]
            expressions[0]: Identifier[87,88] name="b"
            expressions[1]: BinaryExpression[90,95] operator="*"
              left: Identifier[90,91] name="a"
              right: Literal[94,95] value=2 raw="2"
      body[3]: VariableDeclaration[99,131] kind="var"
        declarations: VariableDeclarator[103,130]
          id: Identifier[103,108] name="named"
          init: SequenceExpression[112,129]
            expressions[0]: Identifier[112,113] name="b"
            expressions[1]: FunctionExpression[115,129]
              body: BlockStatement[127,129]
      body[4]: VariableDeclaration[133,203] kind="var"
        declarations: VariableDeclarator[137,202]
          id: Identifier[137,143] name="object"
          init: ObjectExpression[146,202]
            properties[0]: Property[148,165] kind="init"
              key: Identifier[148,153] name="value"
              value: SequenceExpression[156,164]
                expressions[0]: Identifier[156,157] name="b"
                expressions[1]: BinaryExpression[159,164] operator="-"
                  left: Identifier[159,160] name="a"
                  right: Literal[163,164] value=1 raw="1"
            properties[1]: Property[167,200] kind="init"
              key: Identifier[167,171] name="list"
              value: ArrayExpression[173,200]
                elements: SpreadElement[174,199]
                  argument: SequenceExpression[178,198]
                    expressions[0]: Identifier[178,179] name="b"
                    expressions[1]: ConditionalExpression[181,198]
                      test: BinaryExpression[181,186] operator=">"
                        left: Identifier[181,182] name="a"
                        right: Literal[185,186] value=9 raw="9"
                      consequent: ArrayExpression[189,192]
                        elements: Literal[190,191] value=1 raw="1"
                      alternate: ArrayExpression[195,198]
                        elements: Literal[196,197] value=2 raw="2"
      body[5]: ExpressionStatement[205,279]
        expression: CallExpression[205,278]
          callee: MemberExpression[205,216]
            object: Identifier[205,212] name="console"
            property: Identifier[213,216] name="log"
          arguments[0]: Identifier[217,218] name="a"
          arguments[1]: Identifier[220,221] name="c"
          arguments[2]: MemberExpression[223,233]
            object: Identifier[223,228] name="named"
            property: Identifier[229,233] name="name"
          arguments[3]: MemberExpression[235,247]
            object: Identifier[235,241] name="object"
            property: Identifier[242,247] name="value"
          arguments[4]: MemberExpression[249,260]
            object: Identifier[249,255] name="object"
            property: Identifier[256,260] name="list"
          arguments[5]: TemplateLiteral[262,277]
            quasis[0]: TemplateElement[263,263] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[276,276] value={"raw":"","cooked":""} tail
            expressions: SequenceExpression[266,274]
              expressions[0]: Identifier[266,267] name="b"
              expressions[1]: BinaryExpression[269,274] operator="/"
                left: Identifier[269,270] name="a"
                right: Literal[273,274] value=2 raw="2"
      body[6]: ReturnStatement[281,302]
        argument: SequenceExpression[289,300]
          expressions[0]: Identifier[289,293] name="held"
          expressions[1]: BinaryExpression[295,300] operator="+"
            left: Identifier[295,296] name="a"
            right: Literal[299,300] value=1 raw="1"
  body[2]: ExpressionStatement[305,339]
    expression: CallExpression[305,338]
      callee: MemberExpression[305,316]
        object: Identifier[305,312] name="console"
        property: Identifier[313,316] name="log"
      arguments[0]: CallExpression[317,326]
        callee: Identifier[317,320] name="run"
        arguments[0]: Literal[321,322] value=1 raw="1"
        arguments[1]: Literal[324,325] value=2 raw="2"
      arguments[1]: CallExpression[328,337]
        callee: Identifier[328,331] name="run"
        arguments[0]: Literal[332,333] value=3 raw="3"
        arguments[1]: Literal[335,336] value=4 raw="4"
  body[3]: FunctionDeclaration[340,457]
    id: Identifier[349,356] name="missing"
    params: Identifier[357,358] name="a"
    body: BlockStatement[360,457]
      body[0]: TryStatement[363,444]
        block: BlockStatement[367,398]
          body: ExpressionStatement[371,395]
            expression: AssignmentExpression[371,394] operator="="
              left: Identifier[371,372] name="a"
              right: SequenceExpression[376,393]
                expressions[0]: Identifier[376,386] name="undeclared"
                expressions[1]: BinaryExpression[388,393] operator="+"
                  left: Identifier[388,389] name="a"
                  right: Literal[392,393] value=1 raw="1"
        handler: CatchClause[399,444]
          param: Identifier[406,411] name="error"
          body: BlockStatement[413,444]
            body: ExpressionStatement[417,441]
              expression: CallExpression[417,440]
                callee: MemberExpression[417,428]
                  object: Identifier[417,424] name="console"
                  property: Identifier[425,428] name="log"
                arguments: MemberExpression[429,439]
                  object: Identifier[429,434] name="error"
                  property: Identifier[435,439] name="name"
      body[1]: ReturnStatement[446,455]
        argument: Identifier[453,454] name="a"
  body[4]: ExpressionStatement[458,482]
    expression: CallExpression[458,481]
      callee: MemberExpression[458,469]
        object: Identifier[458,465] name="console"
        property: Identifier[466,469] name="log"
      arguments: CallExpression[470,480]
        callee: Identifier[470,477] name="missing"
        arguments: Literal[478,479] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var held = 1;
function run(a, b) {
  a = (b, a + 4);
  var c = { value: 0 };
  c.value = (b, a * 2);
  var named = (b, function () {});
  var object = { value: (b, a - 1), list: [...(b, a > 9 ? [1] : [2])] };
  console.log(a, c, named.name, object.value, object.list, `${b, a / 2}`);
  return held, a + 1;
}
console.log(run(1, 2), run(3, 4));
function missing(a) {
  try {
    a = (undeclared, a + 1);
  } catch (error) {
    console.log(error.name);
  }
  return a;
}
console.log(missing(1));
```

## prints {"mode":"minify"}: code

```
var held=1;function run(a,b){a=(b,a+4);var c={value:0};c.value=(b,a*2);var named=(b,function(){});var object={value:(b,a-1),list:[...(b,a>9?[1]:[2])]};console.log(a,c,named.name,object.value,object.list,`${b,a/2}`);return held,a+1}console.log(run(1,2),run(3,4));function missing(a){try{a=(undeclared,a+1)}catch(error){console.log(error.name)}return a}console.log(missing(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(a,b){a+=4;var c={value:0};c.value=a*2;var named=function(){},object={value:a-1,list:[...a>9?[1]:[2]]};return console.log(a,c,named.name,object.value,object.list,`${a/2}`),a+1}console.log(run(1,2),run(3,4)),console.log(function(a){try{a=(undeclared,a+1)}catch(error){console.log(error.name)}return a}(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var held=1;function run(a,b){a+=4;var c={value:0};c.value=a*2;var named=function(){},object={value:a-1,list:[...a>9?[1]:[2]]};return console.log(a,c,named.name,object.value,object.list,`${a/2}`),a+1}console.log(run(1,2),run(3,4));function missing(a){try{a=(undeclared,a+1)}catch(error){console.log(error.name)}return a}console.log(missing(1));
```

## prints {"mode":"copy"}: code

```
var held = 1;
function run(a, b) {
	a = (b, a + 4);
	var c = { value: 0 };
	c.value = (b, a * 2);
	var named = (b, function () {});
	var object = { value: (b, a - 1), list: [...(b, a > 9 ? [1] : [2])] };
	console.log(a, c, named.name, object.value, object.list, `${(b, a / 2)}`);
	return (held, a + 1);
}
console.log(run(1, 2), run(3, 4));
function missing(a) {
	try {
		a = (undeclared, a + 1);
	} catch (error) {
		console.log(error.name);
	}
	return a;
}
console.log(missing(1));

```
