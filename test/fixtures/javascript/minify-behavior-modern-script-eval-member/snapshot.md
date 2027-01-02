## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,87] =[88,89] num[90,91] ;[91,92] name[93,100] .[100,101] name[101,104] ([104,105] this[105,109] .[109,110] name[110,114] ([114,115] string[115,122|116,121]="value" )[122,123] ,[123,124] name[125,135] .[135,136] name[136,140] ([140,141] string[141,148|142,147]="value" )[148,149] )[149,150] ;[150,151] name[152,159] .[159,160] name[160,163] ([163,164] name[164,171] .[171,172] name[172,175] ([175,176] name[176,186] ,[186,187] string[188,195|189,194]="value" )[195,196] ,[196,197] name[198,204] .[204,205] name[205,229] ([229,230] this[230,234] ,[234,235] string[236,243|237,242]="value" )[243,244] .[244,245] name[245,250] )[250,251] ;[251,252] name[253,256] name[257,269] =[270,271] num[272,273] ;[273,274] var[275,278] name[279,283] =[284,285] string[286,307|287,306]="return lexicalValue" ;[307,308] name[309,316] .[316,317] name[317,320] ([320,321] name[321,329] ([329,330] name[330,334] )[334,335] ([335,336] )[336,337] )[337,338] ;[338,339] var[340,343] name[344,348] =[349,350] num[351,352] ;[352,353] name[354,361] .[361,362] name[362,365] ([365,366] name[366,374] ([374,375] string[375,388|376,387]="return café" )[388,389] ([389,390] )[390,391] )[391,392] ;[392,393] end=394
```

## parses: tree

```
Program[0,394] sourceType="script"
  body[0]: VariableDeclaration[78,92] kind="var"
    declarations: VariableDeclarator[82,91]
      id: Identifier[82,87] name="value"
      init: Literal[90,91] value=1 raw="1"
  body[1]: ExpressionStatement[93,151]
    expression: CallExpression[93,150]
      callee: MemberExpression[93,104]
        object: Identifier[93,100] name="console"
        property: Identifier[101,104] name="log"
      arguments[0]: CallExpression[105,123]
        callee: MemberExpression[105,114]
          object: ThisExpression[105,109]
          property: Identifier[110,114] name="eval"
        arguments: Literal[115,122] value="value" raw="\"value\""
      arguments[1]: CallExpression[125,149]
        callee: MemberExpression[125,140]
          object: Identifier[125,135] name="globalThis"
          property: Identifier[136,140] name="eval"
        arguments: Literal[141,148] value="value" raw="\"value\""
  body[2]: ExpressionStatement[152,252]
    expression: CallExpression[152,251]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments[0]: CallExpression[164,196]
        callee: MemberExpression[164,175]
          object: Identifier[164,171] name="Reflect"
          property: Identifier[172,175] name="has"
        arguments[0]: Identifier[176,186] name="globalThis"
        arguments[1]: Literal[188,195] value="value" raw="\"value\""
      arguments[1]: MemberExpression[198,250]
        object: CallExpression[198,244]
          callee: MemberExpression[198,229]
            object: Identifier[198,204] name="Object"
            property: Identifier[205,229] name="getOwnPropertyDescriptor"
          arguments[0]: ThisExpression[230,234]
          arguments[1]: Literal[236,243] value="value" raw="\"value\""
        property: Identifier[245,250] name="value"
  body[3]: VariableDeclaration[253,274] kind="let"
    declarations: VariableDeclarator[257,273]
      id: Identifier[257,269] name="lexicalValue"
      init: Literal[272,273] value=1 raw="1"
  body[4]: VariableDeclaration[275,308] kind="var"
    declarations: VariableDeclarator[279,307]
      id: Identifier[279,283] name="body"
      init: Literal[286,307] value="return lexicalValue" raw="\"return lexicalValue\""
  body[5]: ExpressionStatement[309,339]
    expression: CallExpression[309,338]
      callee: MemberExpression[309,320]
        object: Identifier[309,316] name="console"
        property: Identifier[317,320] name="log"
      arguments: CallExpression[321,337]
        callee: CallExpression[321,335]
          callee: Identifier[321,329] name="Function"
          arguments: Identifier[330,334] name="body"
  body[6]: VariableDeclaration[340,353] kind="var"
    declarations: VariableDeclarator[344,352]
      id: Identifier[344,348] name="café"
      init: Literal[351,352] value=2 raw="2"
  body[7]: ExpressionStatement[354,393]
    expression: CallExpression[354,392]
      callee: MemberExpression[354,365]
        object: Identifier[354,361] name="console"
        property: Identifier[362,365] name="log"
      arguments: CallExpression[366,391]
        callee: CallExpression[366,389]
          callee: Identifier[366,374] name="Function"
          arguments: Literal[375,388] value="return café" raw="\"return café\""
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var value=1;console.log(this.eval("value"),globalThis.eval("value"));console.log(Reflect.has(globalThis,"value"),Object.getOwnPropertyDescriptor(this,"value").value);let lexicalValue=1;var body="return lexicalValue";console.log(Function(body)());var café=2;console.log(Function("return café")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var value=1;console.log(this.eval("value"),globalThis.eval("value")),console.log(Reflect.has(globalThis,"value"),Object.getOwnPropertyDescriptor(this,"value").value);let lexicalValue=1;var body="return lexicalValue";console.log(Function(body)());var café=2;console.log(Function("return café")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var value=1;console.log(this.eval("value"),globalThis.eval("value")),console.log(Reflect.has(globalThis,"value"),Object.getOwnPropertyDescriptor(this,"value").value);let lexicalValue=1;var body="return lexicalValue";console.log(Function(body)());var café=2;console.log(Function("return café")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var value=1;console.log(this.eval("value"),globalThis.eval("value")),console.log(Reflect.has(globalThis,"value"),Object.getOwnPropertyDescriptor(this,"value").value);let lexicalValue=1;var body="return lexicalValue";console.log(Function(body)());var café=2;console.log(Function("return café")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var value=1
console.log(this.eval("value"),globalThis.eval("value"))
console.log(Reflect.has(globalThis,"value"),Object.getOwnPropertyDescriptor(this,"value").value)
let lexicalValue=1
var body="return lexicalValue"
console.log(Function(body)())
var café=2
console.log(Function("return café")())

```
