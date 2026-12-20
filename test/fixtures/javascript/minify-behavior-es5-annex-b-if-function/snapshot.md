## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- if[78,80] ([81,82] false[82,87] )[87,88] function[89,97] name[98,105] ([105,106] )[106,107] {[108,109] return[110,116] num[117,118] ;[118,119] }[120,121] name[122,129] .[129,130] name[130,133] ([133,134] typeof[134,140] name[141,148] )[148,149] ;[149,150] try[151,154] {[155,156] name[157,164] .[164,165] name[165,168] ([168,169] name[169,176] ([176,177] )[177,178] )[178,179] ;[179,180] }[181,182] catch[183,188] ([189,190] name[190,195] )[195,196] {[197,198] name[199,206] .[206,207] name[207,210] ([210,211] string[211,218|212,217]="throw" )[218,219] ;[219,220] }[221,222] if[223,225] ([226,227] true[227,231] )[231,232] function[233,241] name[242,247] ([247,248] )[248,249] {[250,251] return[252,258] num[259,260] ;[260,261] }[262,263] name[264,271] .[271,272] name[272,275] ([275,276] typeof[276,282] name[283,288] ,[288,289] name[290,295] ([295,296] )[296,297] )[297,298] ;[298,299] name[300,307] .[307,308] name[308,311] ([311,312] typeof[312,318] name[319,324] )[324,325] ;[325,326] if[327,329] ([330,331] true[331,335] )[335,336] function[337,345] name[346,351] ([351,352] )[352,353] {[354,355] return[356,362] num[363,364] ;[364,365] }[366,367] name[368,375] .[375,376] name[376,379] ([379,380] typeof[380,386] name[387,392] ,[392,393] name[394,399] ([399,400] )[400,401] )[401,402] ;[402,403] end=404
```

## parses: tree

```
Program[0,404] sourceType="script"
  body[0]: IfStatement[78,121]
    test: Literal[82,87] value=false raw="false"
    consequent: FunctionDeclaration[89,121]
      id: Identifier[98,105] name="skipped"
      body: BlockStatement[108,121]
        body: ReturnStatement[110,119]
          argument: Literal[117,118] value=1 raw="1"
  body[1]: ExpressionStatement[122,150]
    expression: CallExpression[122,149]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: UnaryExpression[134,148] prefix operator="typeof"
        argument: Identifier[141,148] name="skipped"
  body[2]: TryStatement[151,222]
    block: BlockStatement[155,182]
      body: ExpressionStatement[157,180]
        expression: CallExpression[157,179]
          callee: MemberExpression[157,168]
            object: Identifier[157,164] name="console"
            property: Identifier[165,168] name="log"
          arguments: CallExpression[169,178]
            callee: Identifier[169,176] name="skipped"
    handler: CatchClause[183,222]
      param: Identifier[190,195] name="error"
      body: BlockStatement[197,222]
        body: ExpressionStatement[199,220]
          expression: CallExpression[199,219]
            callee: MemberExpression[199,210]
              object: Identifier[199,206] name="console"
              property: Identifier[207,210] name="log"
            arguments: Literal[211,218] value="throw" raw="\"throw\""
  body[3]: IfStatement[223,263]
    test: Literal[227,231] value=true raw="true"
    consequent: FunctionDeclaration[233,263]
      id: Identifier[242,247] name="taken"
      body: BlockStatement[250,263]
        body: ReturnStatement[252,261]
          argument: Literal[259,260] value=2 raw="2"
  body[4]: ExpressionStatement[264,299]
    expression: CallExpression[264,298]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments[0]: UnaryExpression[276,288] prefix operator="typeof"
        argument: Identifier[283,288] name="taken"
      arguments[1]: CallExpression[290,297]
        callee: Identifier[290,295] name="taken"
  body[5]: ExpressionStatement[300,326]
    expression: CallExpression[300,325]
      callee: MemberExpression[300,311]
        object: Identifier[300,307] name="console"
        property: Identifier[308,311] name="log"
      arguments: UnaryExpression[312,324] prefix operator="typeof"
        argument: Identifier[319,324] name="later"
  body[6]: IfStatement[327,367]
    test: Literal[331,335] value=true raw="true"
    consequent: FunctionDeclaration[337,367]
      id: Identifier[346,351] name="later"
      body: BlockStatement[354,367]
        body: ReturnStatement[356,365]
          argument: Literal[363,364] value=3 raw="3"
  body[7]: ExpressionStatement[368,403]
    expression: CallExpression[368,402]
      callee: MemberExpression[368,379]
        object: Identifier[368,375] name="console"
        property: Identifier[376,379] name="log"
      arguments[0]: UnaryExpression[380,392] prefix operator="typeof"
        argument: Identifier[387,392] name="later"
      arguments[1]: CallExpression[394,401]
        callee: Identifier[394,399] name="later"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
if(false)function skipped(){return 1}console.log(typeof skipped);try{console.log(skipped())}catch(error){console.log("throw")}if(true)function taken(){return 2}console.log(typeof taken,taken());console.log(typeof later);if(true)function later(){return 3}console.log(typeof later,later());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
if(0)function skipped(){return 1}console.log(typeof skipped);try{console.log(skipped())}catch(error){console.log("throw")}if(1)function taken(){return 2}console.log(typeof taken,taken()),console.log(typeof later);if(1)function later(){return 3}console.log(typeof later,later());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
if(0)function e(){return 1}console.log(typeof e);try{console.log(e())}catch(n){console.log("throw")}if(1)function o(){return 2}console.log(typeof o,o()),console.log(typeof t);if(1)function t(){return 3}console.log(typeof t,t());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
if(0)function skipped(){return 1}console.log(typeof skipped);try{console.log(skipped())}catch(error){console.log("throw")}if(1)function taken(){return 2}console.log(typeof taken,taken()),console.log(typeof later);if(1)function later(){return 3}console.log(typeof later,later());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
if(0)function skipped(){return 1}console.log(typeof skipped)
try{console.log(skipped())}catch{console.log("throw")}if(1)function taken(){return 2}console.log(typeof taken,taken())
console.log(typeof later)
if(1)function later(){return 3}console.log(typeof later,later())

```
