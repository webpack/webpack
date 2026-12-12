## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,22] ;[22,23] function[24,32] name[33,36] ([36,37] name[37,42] )[42,43] {[44,45] name[47,51] =[52,53] name[54,59] ;[59,60] }[61,62] !/~[63,64] ([64,65] function[65,73] ([74,75] )[75,76] {[77,78] name[80,83] ([83,84] function[84,92] ([93,94] )[94,95] {[96,97] return[100,106] name[107,111] ;[111,112] }[114,115] )[115,116] ;[116,117] name[119,122] name[123,127] =[128,129] num[130,131] ;[131,132] return[134,140] name[141,145] ;[145,146] }[147,148] )[148,149] ([149,150] )[150,151] ;[151,152] function[153,161] name[162,170] ([170,171] name[171,176] )[176,177] {[178,179] if[181,183] ([184,185] name[185,190] ==/!=/===/!==[191,194] null[195,199] )[199,200] {[201,202] if[205,207] ([208,209] name[209,214] .[214,215] name[215,220] ==/!=/===/!==[221,224] null[225,229] )[229,230] return[231,237] true[238,242] ;[242,243] return[246,252] false[253,258] ;[258,259] }[261,262] var[264,267] name[268,273] =[274,275] name[276,281] ;[281,282] return[284,290] name[291,296] ;[296,297] }[298,299] name[300,303] .[303,304] name[304,308] ([308,309] name[309,313] ([313,314] )[314,315] ,[315,316] name[317,325] ([325,326] {[326,327] name[328,333] :[333,334] num[335,336] }[337,338] )[338,339] ,[339,340] name[341,349] ([349,350] {[350,351] name[352,357] :[357,358] null[359,363] }[364,365] )[365,366] )[366,367] ;[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,384] .[384,385] name[385,389] ([389,390] )[390,391] )[391,392] ;[392,393] end=394
```

## parses: tree

```
Program[0,394] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,23] kind="var"
    declarations: VariableDeclarator[18,22]
      id: Identifier[18,22] name="read"
  body[2]: FunctionDeclaration[24,62]
    id: Identifier[33,36] name="use"
    params: Identifier[37,42] name="value"
    body: BlockStatement[44,62]
      body: ExpressionStatement[47,60]
        expression: AssignmentExpression[47,59] operator="="
          left: Identifier[47,51] name="read"
          right: Identifier[54,59] name="value"
  body[3]: ExpressionStatement[63,152]
    expression: UnaryExpression[63,151] prefix operator="!"
      argument: CallExpression[64,151]
        callee: FunctionExpression[65,148]
          body: BlockStatement[77,148]
            body[0]: ExpressionStatement[80,117]
              expression: CallExpression[80,116]
                callee: Identifier[80,83] name="use"
                arguments: FunctionExpression[84,115]
                  body: BlockStatement[96,115]
                    body: ReturnStatement[100,112]
                      argument: Identifier[107,111] name="kept"
            body[1]: VariableDeclaration[119,132] kind="let"
              declarations: VariableDeclarator[123,131]
                id: Identifier[123,127] name="kept"
                init: Literal[130,131] value=1 raw="1"
            body[2]: ReturnStatement[134,146]
              argument: Identifier[141,145] name="kept"
  body[4]: FunctionDeclaration[153,299]
    id: Identifier[162,170] name="captures"
    params: Identifier[171,176] name="state"
    body: BlockStatement[178,299]
      body[0]: IfStatement[181,262]
        test: BinaryExpression[185,199] operator="!=="
          left: Identifier[185,190] name="state"
          right: Literal[195,199] raw="null"
        consequent: BlockStatement[201,262]
          body[0]: IfStatement[205,243]
            test: BinaryExpression[209,229] operator="!=="
              left: MemberExpression[209,220]
                object: Identifier[209,214] name="state"
                property: Identifier[215,220] name="inner"
              right: Literal[225,229] raw="null"
            consequent: ReturnStatement[231,243]
              argument: Literal[238,242] value=true raw="true"
          body[1]: ReturnStatement[246,259]
            argument: Literal[253,258] value=false raw="false"
      body[1]: VariableDeclaration[264,282] kind="var"
        declarations: VariableDeclarator[268,281]
          id: Identifier[268,273] name="props"
          init: Identifier[276,281] name="state"
      body[2]: ReturnStatement[284,297]
        argument: Identifier[291,296] name="props"
  body[5]: ExpressionStatement[300,368]
    expression: CallExpression[300,367]
      callee: MemberExpression[300,308]
        object: Identifier[300,303] name="log"
        property: Identifier[304,308] name="push"
      arguments[0]: CallExpression[309,315]
        callee: Identifier[309,313] name="read"
      arguments[1]: CallExpression[317,339]
        callee: Identifier[317,325] name="captures"
        arguments: ObjectExpression[326,338]
          properties: Property[328,336] kind="init"
            key: Identifier[328,333] name="inner"
            value: Literal[335,336] value=1 raw="1"
      arguments[2]: CallExpression[341,366]
        callee: Identifier[341,349] name="captures"
        arguments: ObjectExpression[350,365]
          properties: Property[352,363] kind="init"
            key: Identifier[352,357] name="inner"
            value: Literal[359,363] raw="null"
  body[6]: ExpressionStatement[369,393]
    expression: CallExpression[369,392]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments: CallExpression[381,391]
        callee: MemberExpression[381,389]
          object: Identifier[381,384] name="log"
          property: Identifier[385,389] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var read;
function use(value) {
  read = value;
}
!function() {
  use(
    function() {
      return kept;
    }
  );
  let kept = 1;
  return kept;
}();
function captures(state) {
  if (state !== null) {
    if (state.inner !== null) return true;
    return false;
  }
  var props = state;
  return props;
}
log.push(read(), captures({ inner: 1 }), captures({ inner: null }));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var read;function use(value){read=value}!function(){use(function(){return kept});let kept=1;return kept}();function captures(state){if(state!==null){if(state.inner!==null)return true;return false}var props=state;return props}log.push(read(),captures({inner:1}),captures({inner:null}));console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[],r;{r=function(){return e};let e=1}function t(e){return e!==null?e.inner!==null:e}e.push(r(),t({inner:1}),t({inner:null})),console.log(e.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],read;function use(value){read=value}{use(function(){return kept});let kept=1}function captures(state){return state!==null?state.inner!==null:state}log.push(read(),captures({inner:1}),captures({inner:null})),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var read;
function use(value) {
	read = value;
}
!(function () {
	use(function () {
		return kept;
	});
	let kept = 1;
	return kept;
})();
function captures(state) {
	if (state !== null) {
		if (state.inner !== null) return true;
		return false;
	}
	var props = state;
	return props;
}
log.push(read(), captures({ inner: 1 }), captures({ inner: null }));
console.log(log.join());

```
