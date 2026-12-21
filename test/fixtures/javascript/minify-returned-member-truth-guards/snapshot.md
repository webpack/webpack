## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,17] )[17,18] {[19,20] return[22,28] name[29,35] .[35,36] name[36,37] ;[37,38] }[39,40] )[40,41] ([41,42] {[42,43] name[44,45] :[45,46] num[47,48] }[49,50] )[50,51] ?[53,54] name[55,62] .[62,63] name[63,66] ([66,67] string[67,74|68,73]="wrong" )[74,75] :[77,78] name[79,86] .[86,87] name[87,90] ([90,91] string[91,104|92,103]="conditional" )[104,105] ;[105,106] ([107,108] ([108,109] name[109,115] )[115,116] =>[117,119] name[120,126] .[126,127] name[127,128] )[128,129] ([129,130] {[130,131] name[132,133] :[133,134] num[135,136] }[137,138] )[138,139] ||[140,142] name[143,150] .[150,151] name[151,154] ([154,155] string[155,164|156,163]="logical" )[164,165] ;[165,166] ([167,168] function[168,176] ([177,178] )[178,179] {[180,181] name[183,190] .[190,191] name[191,194] ([194,195] string[195,203|196,202]="prefix" )[203,204] ;[204,205] return[207,213] {[214,215] name[216,217] :[217,218] num[219,220] }[221,222] .[222,223] name[223,224] ;[224,225] }[226,227] )[227,228] ([228,229] )[229,230] ?[232,233] name[234,241] .[241,242] name[242,245] ([245,246] string[246,253|247,252]="wrong" )[253,254] :[256,257] name[258,265] .[265,266] name[266,269] ([269,270] string[270,280|271,279]="prefixed" )[280,281] ;[281,282] ([283,284] function[284,292] ([293,294] name[294,300] )[300,301] {[302,303] return[305,311] name[312,318] .[318,319] name[319,320] ;[320,321] }[322,323] )[323,324] ([324,325] ([325,326] name[326,333] .[333,334] name[334,337] ([337,338] string[338,348|339,347]="argument" )[348,349] ,[349,350] {[351,352] name[353,354] :[354,355] num[356,357] }[358,359] )[359,360] )[360,361] ||[362,364] name[365,372] .[372,373] name[373,376] ([376,377] string[377,396|378,395]="argument fallback" )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body[0]: ExpressionStatement[0,106]
    expression: ConditionalExpression[0,105]
      test: CallExpression[0,51]
        callee: FunctionExpression[1,40]
          params: Identifier[11,17] name="record"
          body: BlockStatement[19,40]
            body: ReturnStatement[22,38]
              argument: MemberExpression[29,37]
                object: Identifier[29,35] name="record"
                property: Identifier[36,37] name="b"
        arguments: ObjectExpression[42,50]
          properties: Property[44,48] kind="init"
            key: Identifier[44,45] name="a"
            value: Literal[47,48] value=1 raw="1"
      consequent: CallExpression[55,75]
        callee: MemberExpression[55,66]
          object: Identifier[55,62] name="console"
          property: Identifier[63,66] name="log"
        arguments: Literal[67,74] value="wrong" raw="\"wrong\""
      alternate: CallExpression[79,105]
        callee: MemberExpression[79,90]
          object: Identifier[79,86] name="console"
          property: Identifier[87,90] name="log"
        arguments: Literal[91,104] value="conditional" raw="\"conditional\""
  body[1]: ExpressionStatement[107,166]
    expression: LogicalExpression[107,165] operator="||"
      left: CallExpression[107,139]
        callee: ArrowFunctionExpression[108,128] expression
          params: Identifier[109,115] name="record"
          body: MemberExpression[120,128]
            object: Identifier[120,126] name="record"
            property: Identifier[127,128] name="b"
        arguments: ObjectExpression[130,138]
          properties: Property[132,136] kind="init"
            key: Identifier[132,133] name="a"
            value: Literal[135,136] value=1 raw="1"
      right: CallExpression[143,165]
        callee: MemberExpression[143,154]
          object: Identifier[143,150] name="console"
          property: Identifier[151,154] name="log"
        arguments: Literal[155,164] value="logical" raw="\"logical\""
  body[2]: ExpressionStatement[167,282]
    expression: ConditionalExpression[167,281]
      test: CallExpression[167,230]
        callee: FunctionExpression[168,227]
          body: BlockStatement[180,227]
            body[0]: ExpressionStatement[183,205]
              expression: CallExpression[183,204]
                callee: MemberExpression[183,194]
                  object: Identifier[183,190] name="console"
                  property: Identifier[191,194] name="log"
                arguments: Literal[195,203] value="prefix" raw="\"prefix\""
            body[1]: ReturnStatement[207,225]
              argument: MemberExpression[214,224]
                object: ObjectExpression[214,222]
                  properties: Property[216,220] kind="init"
                    key: Identifier[216,217] name="a"
                    value: Literal[219,220] value=1 raw="1"
                property: Identifier[223,224] name="b"
      consequent: CallExpression[234,254]
        callee: MemberExpression[234,245]
          object: Identifier[234,241] name="console"
          property: Identifier[242,245] name="log"
        arguments: Literal[246,253] value="wrong" raw="\"wrong\""
      alternate: CallExpression[258,281]
        callee: MemberExpression[258,269]
          object: Identifier[258,265] name="console"
          property: Identifier[266,269] name="log"
        arguments: Literal[270,280] value="prefixed" raw="\"prefixed\""
  body[3]: ExpressionStatement[283,398]
    expression: LogicalExpression[283,397] operator="||"
      left: CallExpression[283,361]
        callee: FunctionExpression[284,323]
          params: Identifier[294,300] name="record"
          body: BlockStatement[302,323]
            body: ReturnStatement[305,321]
              argument: MemberExpression[312,320]
                object: Identifier[312,318] name="record"
                property: Identifier[319,320] name="b"
        arguments: SequenceExpression[326,359]
          expressions[0]: CallExpression[326,349]
            callee: MemberExpression[326,337]
              object: Identifier[326,333] name="console"
              property: Identifier[334,337] name="log"
            arguments: Literal[338,348] value="argument" raw="\"argument\""
          expressions[1]: ObjectExpression[351,359]
            properties: Property[353,357] kind="init"
              key: Identifier[353,354] name="a"
              value: Literal[356,357] value=1 raw="1"
      right: CallExpression[365,397]
        callee: MemberExpression[365,376]
          object: Identifier[365,372] name="console"
          property: Identifier[373,376] name="log"
        arguments: Literal[377,396] value="argument fallback" raw="\"argument fallback\""
```

## prints {"mode":"beautify"}: code

```
(
  function (record) {
    return record.b;
  }
)({ a: 1 }) ? console.log("wrong") : console.log("conditional");
((record) => record.b)({ a: 1 }) || console.log("logical");
(
  function () {
    console.log("prefix");
    return { a: 1 }.b;
  }
)() ? console.log("wrong") : console.log("prefixed");
(
    function (record) {
      return record.b;
    }
  )((console.log("argument"), { a: 1 })) ||
  console.log("argument fallback");
```

## prints {"mode":"minify"}: code

```
(function(record){return record.b})({a:1})?console.log("wrong"):console.log("conditional");(record=>record.b)({a:1})||console.log("logical");(function(){console.log("prefix");return{a:1}.b})()?console.log("wrong"):console.log("prefixed");(function(record){return record.b})((console.log("argument"),{a:1}))||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("conditional"),console.log("logical"),console.log("prefix"),console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("conditional"),console.log("logical"),console.log("prefix"),console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"copy"}: code

```
(function (record) {
	return record.b;
})({ a: 1 })
	? console.log("wrong")
	: console.log("conditional");
((record) => record.b)({ a: 1 }) || console.log("logical");
(function () {
	console.log("prefix");
	return { a: 1 }.b;
})()
	? console.log("wrong")
	: console.log("prefixed");
(function (record) {
	return record.b;
})((console.log("argument"), { a: 1 })) || console.log("argument fallback");

```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log((function(){return void 0})()?"wrong":"conditional"),(()=>{})()||console.log("logical"),function(){return console.log("prefix"),void 0}()?console.log("wrong"):console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log(void 0?"wrong":"conditional"),void 0||console.log("logical"),(console.log("prefix"),void 0)?console.log("wrong"):console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log("conditional"),console.log("logical"),console.log("prefix"),void 0,console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
void 0,console.log("conditional"),void 0,console.log("logical"),console.log("prefix"),void 0,console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
({a:1}).b?console.log("wrong"):console.log("conditional");({a:1}).b||console.log("logical");(console.log("prefix"),{a:1}.b)?console.log("wrong"):console.log("prefixed"),(console.log("argument"),{a:1}).b||console.log("argument fallback");
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log("conditional");console.log("logical");console.log("prefix"),console.log("prefixed");(console.log("argument"),{a:1}).b||console.log("argument fallback");
```
