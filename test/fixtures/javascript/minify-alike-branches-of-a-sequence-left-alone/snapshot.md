## tokenizes: tokens

```
comment[0,76|2,76|0,2]// var[77,80] name[81,84] =[85,86] [[87,88] ][88,89] ;[89,90] function[91,99] name[100,103] ([103,104] name[104,109] )[109,110] {[111,112] name[114,117] .[117,118] name[118,122] ([122,123] name[123,128] )[128,129] ;[129,130] return[132,138] name[139,144] ;[144,145] }[146,147] function[148,156] name[157,161] ([161,162] name[162,167] )[167,168] {[169,170] if[172,174] ([175,176] name[176,179] ([179,180] name[180,185] )[185,186] )[186,187] name[188,191] ([191,192] string[192,199|193,198]="alike" )[199,200] ;[200,201] else[203,207] num[208,209] ,[209,210] name[211,214] ([214,215] string[215,222|216,221]="alike" )[222,223] ;[223,224] }[225,226] function[227,235] name[236,240] ([240,241] name[241,246] )[246,247] {[248,249] if[251,253] ([254,255] name[255,258] ([258,259] name[259,264] )[264,265] )[265,266] name[267,270] ([270,271] string[271,278|272,277]="alike" )[278,279] ;[279,280] else[282,286] name[287,290] ([290,291] string[291,298|292,297]="first" )[298,299] ,[299,300] name[301,304] ([304,305] string[305,312|306,311]="alike" )[312,313] ;[313,314] }[315,316] [[317,318] num[318,319] ,[319,320] num[321,322] ][322,323] .[323,324] name[324,331] ([331,332] function[332,340] ([341,342] name[342,347] )[347,348] {[349,350] name[352,356] ([356,357] name[357,362] )[362,363] ;[363,364] name[366,370] ([370,371] name[371,376] )[376,377] ;[377,378] }[379,380] )[380,381] ;[381,382] name[383,390] .[390,391] name[391,394] ([394,395] name[395,398] .[398,399] name[399,403] ([403,404] )[404,405] )[405,406] ;[406,407] end=408
```

## parses: tree

```
Program[0,408] sourceType="module"
  body[0]: VariableDeclaration[77,90] kind="var"
    declarations: VariableDeclarator[81,89]
      id: Identifier[81,84] name="log"
      init: ArrayExpression[87,89]
  body[1]: FunctionDeclaration[91,147]
    id: Identifier[100,103] name="hit"
    params: Identifier[104,109] name="value"
    body: BlockStatement[111,147]
      body[0]: ExpressionStatement[114,130]
        expression: CallExpression[114,129]
          callee: MemberExpression[114,122]
            object: Identifier[114,117] name="log"
            property: Identifier[118,122] name="push"
          arguments: Identifier[123,128] name="value"
      body[1]: ReturnStatement[132,145]
        argument: Identifier[139,144] name="value"
  body[2]: FunctionDeclaration[148,226]
    id: Identifier[157,161] name="same"
    params: Identifier[162,167] name="value"
    body: BlockStatement[169,226]
      body: IfStatement[172,224]
        test: CallExpression[176,186]
          callee: Identifier[176,179] name="hit"
          arguments: Identifier[180,185] name="value"
        consequent: ExpressionStatement[188,201]
          expression: CallExpression[188,200]
            callee: Identifier[188,191] name="hit"
            arguments: Literal[192,199] value="alike" raw="\"alike\""
        alternate: ExpressionStatement[208,224]
          expression: SequenceExpression[208,223]
            expressions[0]: Literal[208,209] value=0 raw="0"
            expressions[1]: CallExpression[211,223]
              callee: Identifier[211,214] name="hit"
              arguments: Literal[215,222] value="alike" raw="\"alike\""
  body[3]: FunctionDeclaration[227,316]
    id: Identifier[236,240] name="kept"
    params: Identifier[241,246] name="value"
    body: BlockStatement[248,316]
      body: IfStatement[251,314]
        test: CallExpression[255,265]
          callee: Identifier[255,258] name="hit"
          arguments: Identifier[259,264] name="value"
        consequent: ExpressionStatement[267,280]
          expression: CallExpression[267,279]
            callee: Identifier[267,270] name="hit"
            arguments: Literal[271,278] value="alike" raw="\"alike\""
        alternate: ExpressionStatement[287,314]
          expression: SequenceExpression[287,313]
            expressions[0]: CallExpression[287,299]
              callee: Identifier[287,290] name="hit"
              arguments: Literal[291,298] value="first" raw="\"first\""
            expressions[1]: CallExpression[301,313]
              callee: Identifier[301,304] name="hit"
              arguments: Literal[305,312] value="alike" raw="\"alike\""
  body[4]: ExpressionStatement[317,382]
    expression: CallExpression[317,381]
      callee: MemberExpression[317,331]
        object: ArrayExpression[317,323]
          elements[0]: Literal[318,319] value=0 raw="0"
          elements[1]: Literal[321,322] value=1 raw="1"
        property: Identifier[324,331] name="forEach"
      arguments: FunctionExpression[332,380]
        params: Identifier[342,347] name="value"
        body: BlockStatement[349,380]
          body[0]: ExpressionStatement[352,364]
            expression: CallExpression[352,363]
              callee: Identifier[352,356] name="same"
              arguments: Identifier[357,362] name="value"
          body[1]: ExpressionStatement[366,378]
            expression: CallExpression[366,377]
              callee: Identifier[366,370] name="kept"
              arguments: Identifier[371,376] name="value"
  body[5]: ExpressionStatement[383,407]
    expression: CallExpression[383,406]
      callee: MemberExpression[383,394]
        object: Identifier[383,390] name="console"
        property: Identifier[391,394] name="log"
      arguments: CallExpression[395,405]
        callee: MemberExpression[395,403]
          object: Identifier[395,398] name="log"
          property: Identifier[399,403] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function hit(value) {
  log.push(value);
  return value;
}
function same(value) {
  if (hit(value)) hit("alike"); else 0, hit("alike");
}
function kept(value) {
  if (hit(value)) hit("alike"); else hit("first"), hit("alike");
}
[0, 1].forEach(function (value) {
  same(value);
  kept(value);
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function hit(value){log.push(value);return value}function same(value){if(hit(value))hit("alike");else 0,hit("alike")}function kept(value){if(hit(value))hit("alike");else hit("first"),hit("alike")}[0,1].forEach(function(value){same(value);kept(value)});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function hit(e){return log.push(e),e}function same(e){hit(e),hit("alike")}function kept(e){hit(e)?hit("alike"):(hit("first"),hit("alike"))}[0,1].forEach(function(e){same(e),kept(e)}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// The `else` printing its last item alone holds no parentheses to take off.
var log = [];
function hit(value) {
	log.push(value);
	return value;
}
function same(value) {
	if (hit(value)) hit("alike");
	else 0, hit("alike");
}
function kept(value) {
	if (hit(value)) hit("alike");
	else hit("first"), hit("alike");
}
[0, 1].forEach(function (value) {
	same(value);
	kept(value);
});
console.log(log.join());

```
