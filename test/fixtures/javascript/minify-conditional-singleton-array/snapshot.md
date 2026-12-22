## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] {[22,23] name[28,31] name[32,37] =[38,39] num[40,41] ;[41,42] name[47,48] [[48,49] name[49,54] ++/--[54,56] ][56,57] =[58,59] ([60,61] name[61,68] .[68,69] name[69,72] ([72,73] string[73,86|74,85]="member test" ,[86,87] name[88,93] )[93,94] ,[94,95] name[96,97] )[97,98] ?[99,100] num[101,102] :[103,104] num[105,106] ;[106,107] name[112,119] .[119,120] name[120,123] ([123,124] string[124,139|125,138]="member result" ,[139,140] name[141,146] ,[146,147] name[148,149] [[149,150] num[150,151] ][151,152] )[152,153] ;[153,154] }[155,156] function[158,166] name[167,180] ([180,181] name[181,182] ,[182,183] name[184,185] )[185,186] {[187,188] name[193,196] name[197,202] =[203,204] num[205,206] ;[206,207] [[212,213] name[213,214] [[214,215] name[215,220] ++/--[220,222] ][222,223] ][223,224] =[225,226] ([227,228] name[228,235] .[235,236] name[236,239] ([239,240] string[240,260|241,259]="destructuring test" ,[260,261] name[262,267] )[267,268] ,[268,269] name[270,271] )[271,272] ?[273,274] [[275,276] num[276,277] ][277,278] :[279,280] [[281,282] num[282,283] ][283,284] ;[284,285] name[290,297] .[297,298] name[298,301] ([301,302] string[302,324|303,323]="destructuring result" ,[324,325] name[326,331] ,[331,332] name[333,334] [[334,335] num[335,336] ][336,337] )[337,338] ;[338,339] }[340,341] var[343,346] name[347,363] ;[363,364] function[366,374] name[375,385] ([385,386] name[386,387] )[387,388] {[389,390] name[395,411] =[412,413] ([414,415] name[415,422] .[422,423] name[423,426] ([426,427] string[427,444|428,443]="identifier test" )[444,445] ,[445,446] name[447,448] )[448,449] ?[450,451] num[452,453] :[454,455] num[456,457] ;[457,458] name[463,470] .[470,471] name[471,474] ([474,475] string[475,494|476,493]="identifier result" ,[494,495] name[496,512] )[512,513] ;[513,514] }[515,516] name[518,524] ([524,525] [[525,526] ][526,527] ,[527,528] true[529,533] )[533,534] ;[534,535] name[536,549] ([549,550] [[550,551] ][551,552] ,[552,553] true[554,558] )[558,559] ;[559,560] name[561,571] ([571,572] true[572,576] )[576,577] ;[577,578] end=579
```

## parses: tree

```
Program[0,579] sourceType="module"
  body[0]: FunctionDeclaration[0,156]
    id: Identifier[9,15] name="member"
    params[0]: Identifier[16,17] name="a"
    params[1]: Identifier[19,20] name="b"
    body: BlockStatement[22,156]
      body[0]: VariableDeclaration[28,42] kind="let"
        declarations: VariableDeclarator[32,41]
          id: Identifier[32,37] name="index"
          init: Literal[40,41] value=0 raw="0"
      body[1]: ExpressionStatement[47,107]
        expression: AssignmentExpression[47,106] operator="="
          left: MemberExpression[47,57] computed
            object: Identifier[47,48] name="a"
            property: UpdateExpression[49,56] operator="++"
              argument: Identifier[49,54] name="index"
          right: ConditionalExpression[60,106]
            test: SequenceExpression[61,97]
              expressions[0]: CallExpression[61,94]
                callee: MemberExpression[61,72]
                  object: Identifier[61,68] name="console"
                  property: Identifier[69,72] name="log"
                arguments[0]: Literal[73,86] value="member test" raw="\"member test\""
                arguments[1]: Identifier[88,93] name="index"
              expressions[1]: Identifier[96,97] name="b"
            consequent: Literal[101,102] value=1 raw="1"
            alternate: Literal[105,106] value=2 raw="2"
      body[2]: ExpressionStatement[112,154]
        expression: CallExpression[112,153]
          callee: MemberExpression[112,123]
            object: Identifier[112,119] name="console"
            property: Identifier[120,123] name="log"
          arguments[0]: Literal[124,139] value="member result" raw="\"member result\""
          arguments[1]: Identifier[141,146] name="index"
          arguments[2]: MemberExpression[148,152] computed
            object: Identifier[148,149] name="a"
            property: Literal[150,151] value=0 raw="0"
  body[1]: FunctionDeclaration[158,341]
    id: Identifier[167,180] name="destructuring"
    params[0]: Identifier[181,182] name="a"
    params[1]: Identifier[184,185] name="b"
    body: BlockStatement[187,341]
      body[0]: VariableDeclaration[193,207] kind="let"
        declarations: VariableDeclarator[197,206]
          id: Identifier[197,202] name="index"
          init: Literal[205,206] value=0 raw="0"
      body[1]: ExpressionStatement[212,285]
        expression: AssignmentExpression[212,284] operator="="
          left: ArrayPattern[212,224]
            elements: MemberExpression[213,223] computed
              object: Identifier[213,214] name="a"
              property: UpdateExpression[215,222] operator="++"
                argument: Identifier[215,220] name="index"
          right: ConditionalExpression[227,284]
            test: SequenceExpression[228,271]
              expressions[0]: CallExpression[228,268]
                callee: MemberExpression[228,239]
                  object: Identifier[228,235] name="console"
                  property: Identifier[236,239] name="log"
                arguments[0]: Literal[240,260] value="destructuring test" raw="\"destructuring test\""
                arguments[1]: Identifier[262,267] name="index"
              expressions[1]: Identifier[270,271] name="b"
            consequent: ArrayExpression[275,278]
              elements: Literal[276,277] value=1 raw="1"
            alternate: ArrayExpression[281,284]
              elements: Literal[282,283] value=2 raw="2"
      body[2]: ExpressionStatement[290,339]
        expression: CallExpression[290,338]
          callee: MemberExpression[290,301]
            object: Identifier[290,297] name="console"
            property: Identifier[298,301] name="log"
          arguments[0]: Literal[302,324] value="destructuring result" raw="\"destructuring result\""
          arguments[1]: Identifier[326,331] name="index"
          arguments[2]: MemberExpression[333,337] computed
            object: Identifier[333,334] name="a"
            property: Literal[335,336] value=0 raw="0"
  body[2]: VariableDeclaration[343,364] kind="var"
    declarations: VariableDeclarator[347,363]
      id: Identifier[347,363] name="identifierResult"
  body[3]: FunctionDeclaration[366,516]
    id: Identifier[375,385] name="identifier"
    params: Identifier[386,387] name="b"
    body: BlockStatement[389,516]
      body[0]: ExpressionStatement[395,458]
        expression: AssignmentExpression[395,457] operator="="
          left: Identifier[395,411] name="identifierResult"
          right: ConditionalExpression[414,457]
            test: SequenceExpression[415,448]
              expressions[0]: CallExpression[415,445]
                callee: MemberExpression[415,426]
                  object: Identifier[415,422] name="console"
                  property: Identifier[423,426] name="log"
                arguments: Literal[427,444] value="identifier test" raw="\"identifier test\""
              expressions[1]: Identifier[447,448] name="b"
            consequent: Literal[452,453] value=1 raw="1"
            alternate: Literal[456,457] value=2 raw="2"
      body[1]: ExpressionStatement[463,514]
        expression: CallExpression[463,513]
          callee: MemberExpression[463,474]
            object: Identifier[463,470] name="console"
            property: Identifier[471,474] name="log"
          arguments[0]: Literal[475,494] value="identifier result" raw="\"identifier result\""
          arguments[1]: Identifier[496,512] name="identifierResult"
  body[4]: ExpressionStatement[518,535]
    expression: CallExpression[518,534]
      callee: Identifier[518,524] name="member"
      arguments[0]: ArrayExpression[525,527]
      arguments[1]: Literal[529,533] value=true raw="true"
  body[5]: ExpressionStatement[536,560]
    expression: CallExpression[536,559]
      callee: Identifier[536,549] name="destructuring"
      arguments[0]: ArrayExpression[550,552]
      arguments[1]: Literal[554,558] value=true raw="true"
  body[6]: ExpressionStatement[561,578]
    expression: CallExpression[561,577]
      callee: Identifier[561,571] name="identifier"
      arguments: Literal[572,576] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function member(a, b) {
  let index = 0;
  a[index++] = (console.log("member test", index), b) ? 1 : 2;
  console.log("member result", index, a[0]);
}

function destructuring(a, b) {
  let index = 0;
  [a[index++]] = (console.log("destructuring test", index), b) ? [1] : [2];
  console.log("destructuring result", index, a[0]);
}

var identifierResult;

function identifier(b) {
  identifierResult = (console.log("identifier test"), b) ? 1 : 2;
  console.log("identifier result", identifierResult);
}

member([], true);
destructuring([], true);
identifier(true);
```

## prints {"mode":"minify"}: code

```
function member(a,b){let index=0;a[index++]=(console.log("member test",index),b)?1:2;console.log("member result",index,a[0])}function destructuring(a,b){let index=0;[a[index++]]=(console.log("destructuring test",index),b)?[1]:[2];console.log("destructuring result",index,a[0])}var identifierResult;function identifier(b){identifierResult=(console.log("identifier test"),b)?1:2;console.log("identifier result",identifierResult)}member([],true);destructuring([],true);identifier(true);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function member(e,t){let i=0;e[i++]=(console.log(`member test`,i),t)?1:2,console.log(`member result`,i,e[0])}function destructuring(e,t){let i=0;[e[i++]]=[(console.log(`destructuring test`,i),t)?1:2],console.log(`destructuring result`,i,e[0])}var identifierResult;function identifier(e){identifierResult=(console.log(`identifier test`),e)?1:2,console.log(`identifier result`,identifierResult)}member([],!0),destructuring([],!0),identifier(!0);
```

## prints {"mode":"copy"}: code

```
function member(a, b) {
    let index = 0;
    a[index++] = (console.log("member test", index), b) ? 1 : 2;
    console.log("member result", index, a[0]);
}

function destructuring(a, b) {
    let index = 0;
    [a[index++]] = (console.log("destructuring test", index), b) ? [1] : [2];
    console.log("destructuring result", index, a[0]);
}

var identifierResult;

function identifier(b) {
    identifierResult = (console.log("identifier test"), b) ? 1 : 2;
    console.log("identifier result", identifierResult);
}

member([], true);
destructuring([], true);
identifier(true);

```
