## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] this[106,110] [[110,111] `[111,112] template[112,118] `[118,119] ][119,120] ,[120,121] name[122,129] .[129,130] name[130,133] ([133,134] this[134,138] ,[138,139] string[140,148|141,147]="leaked" )[148,149] )[149,150] ;[150,151] var[152,155] {[156,157] name[158,164] :[164,165] name[166,170] }[171,172] =[173,174] this[175,179] ;[179,180] name[181,188] .[188,189] name[189,192] ([192,193] name[193,197] )[197,198] ;[198,199] var[200,203] name[204,213] =[214,215] num[216,217] ;[217,218] name[219,226] .[226,227] name[227,230] ([230,231] this[231,235] [[235,236] `[236,237] template[237,246] `[246,247] ][247,248] )[248,249] ;[249,250] end=251
```

## parses: tree

```
Program[0,251] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: ExpressionStatement[94,151]
    expression: CallExpression[94,150]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments[0]: MemberExpression[106,120] computed
        object: ThisExpression[106,110]
        property: TemplateLiteral[111,119]
          quasis: TemplateElement[112,118] value={"raw":"leaked","cooked":"leaked"} tail
      arguments[1]: CallExpression[122,149]
        callee: MemberExpression[122,133]
          object: Identifier[122,129] name="Reflect"
          property: Identifier[130,133] name="get"
        arguments[0]: ThisExpression[134,138]
        arguments[1]: Literal[140,148] value="leaked" raw="\"leaked\""
  body[2]: VariableDeclaration[152,180] kind="var"
    declarations: VariableDeclarator[156,179]
      id: ObjectPattern[156,172]
        properties: Property[158,170] kind="init"
          key: Identifier[158,164] name="leaked"
          value: Identifier[166,170] name="read"
      init: ThisExpression[175,179]
  body[3]: ExpressionStatement[181,199]
    expression: CallExpression[181,198]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments: Identifier[193,197] name="read"
  body[4]: VariableDeclaration[200,218] kind="var"
    declarations: VariableDeclarator[204,217]
      id: Identifier[204,213] name="templated"
      init: Literal[216,217] value=3 raw="3"
  body[5]: ExpressionStatement[219,250]
    expression: CallExpression[219,249]
      callee: MemberExpression[219,230]
        object: Identifier[219,226] name="console"
        property: Identifier[227,230] name="log"
      arguments: MemberExpression[231,248] computed
        object: ThisExpression[231,235]
        property: TemplateLiteral[236,247]
          quasis: TemplateElement[237,246] value={"raw":"templated","cooked":"templated"} tail
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;console.log(this[`leaked`],Reflect.get(this,"leaked"));var{leaked:read}=this;console.log(read);var templated=3;console.log(this[`templated`]);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;console.log(this.leaked,Reflect.get(this,"leaked"));var{leaked:read}=this;console.log(read);var templated=3;console.log(this.templated);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;console.log(this.leaked,Reflect.get(this,"leaked"));var{leaked:e}=this;console.log(e);var templated=3;console.log(this.templated);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;console.log(this.leaked,Reflect.get(this,"leaked"));var{leaked:read}=this;console.log(read);var templated=3;console.log(this.templated);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
console.log(this.leaked,Reflect.get(this,"leaked"))
var{leaked:read}=this
console.log(read)
var templated=3
console.log(this.templated)

```
