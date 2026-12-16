## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- if[78,80] ([81,82] false[82,87] )[87,88] function[89,97] name[98,102] ([102,103] )[103,104] {[105,106] return[107,113] num[114,115] ;[115,116] }[117,118] else[119,123] function[124,132] name[133,138] ([138,139] )[139,140] {[141,142] return[143,149] num[150,151] ;[151,152] }[153,154] name[155,162] .[162,163] name[163,166] ([166,167] typeof[167,173] name[174,178] ,[178,179] typeof[180,186] name[187,192] ,[192,193] name[194,199] ([199,200] )[200,201] )[201,202] ;[202,203] if[204,206] ([207,208] true[208,212] )[212,213] function[214,222] name[223,227] ([227,228] )[228,229] {[230,231] return[232,238] num[239,240] ;[240,241] }[242,243] else[244,248] function[249,257] name[258,265] ([265,266] )[266,267] {[268,269] return[270,276] num[277,278] ;[278,279] }[280,281] name[282,289] .[289,290] name[290,293] ([293,294] typeof[294,300] name[301,305] ,[305,306] typeof[307,313] name[314,321] ,[321,322] name[323,327] ([327,328] )[328,329] )[329,330] ;[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="script"
  body[0]: IfStatement[78,154]
    test: Literal[82,87] value=false raw="false"
    consequent: FunctionDeclaration[89,118]
      id: Identifier[98,102] name="left"
      body: BlockStatement[105,118]
        body: ReturnStatement[107,116]
          argument: Literal[114,115] value=1 raw="1"
    alternate: FunctionDeclaration[124,154]
      id: Identifier[133,138] name="right"
      body: BlockStatement[141,154]
        body: ReturnStatement[143,152]
          argument: Literal[150,151] value=2 raw="2"
  body[1]: ExpressionStatement[155,203]
    expression: CallExpression[155,202]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments[0]: UnaryExpression[167,178] prefix operator="typeof"
        argument: Identifier[174,178] name="left"
      arguments[1]: UnaryExpression[180,192] prefix operator="typeof"
        argument: Identifier[187,192] name="right"
      arguments[2]: CallExpression[194,201]
        callee: Identifier[194,199] name="right"
  body[2]: IfStatement[204,281]
    test: Literal[208,212] value=true raw="true"
    consequent: FunctionDeclaration[214,243]
      id: Identifier[223,227] name="kept"
      body: BlockStatement[230,243]
        body: ReturnStatement[232,241]
          argument: Literal[239,240] value=3 raw="3"
    alternate: FunctionDeclaration[249,281]
      id: Identifier[258,265] name="dropped"
      body: BlockStatement[268,281]
        body: ReturnStatement[270,279]
          argument: Literal[277,278] value=4 raw="4"
  body[3]: ExpressionStatement[282,331]
    expression: CallExpression[282,330]
      callee: MemberExpression[282,293]
        object: Identifier[282,289] name="console"
        property: Identifier[290,293] name="log"
      arguments[0]: UnaryExpression[294,305] prefix operator="typeof"
        argument: Identifier[301,305] name="kept"
      arguments[1]: UnaryExpression[307,321] prefix operator="typeof"
        argument: Identifier[314,321] name="dropped"
      arguments[2]: CallExpression[323,329]
        callee: Identifier[323,327] name="kept"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
if(false)function left(){return 1}else function right(){return 2}console.log(typeof left,typeof right,right());if(true)function kept(){return 3}else function dropped(){return 4}console.log(typeof kept,typeof dropped,kept());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
if(0)function left(){return 1}else function right(){return 2}console.log(typeof left,typeof right,right());if(1)function kept(){return 3}else function dropped(){return 4}console.log(typeof kept,typeof dropped,kept());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
if(0)function e(){return 1}else function t(){return 2}console.log(typeof e,typeof t,t());if(1)function o(){return 3}else function n(){return 4}console.log(typeof o,typeof n,o());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
if(0)function left(){return 1}else function right(){return 2}console.log(typeof left,typeof right,right());if(1)function kept(){return 3}else function dropped(){return 4}console.log(typeof kept,typeof dropped,kept());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
if(0)function left(){return 1}else function right(){return 2}console.log(typeof left,typeof right,right())
if(1)function kept(){return 3}else function dropped(){return 4}console.log(typeof kept,typeof dropped,kept())

```
