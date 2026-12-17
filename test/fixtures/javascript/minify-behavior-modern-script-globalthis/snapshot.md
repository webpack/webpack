## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] function[94,102] name[103,108] ([108,109] )[109,110] {[111,112] return[113,119] num[120,121] ;[121,122] }[123,124] name[125,132] .[132,133] name[133,136] ([136,137] name[137,147] .[147,148] name[148,154] ,[154,155] string[156,164|157,163]="leaked" in[165,167] name[168,178] ,[178,179] name[180,190] .[190,191] name[191,196] ([196,197] )[197,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: FunctionDeclaration[94,124]
    id: Identifier[103,108] name="named"
    body: BlockStatement[111,124]
      body: ReturnStatement[113,122]
        argument: Literal[120,121] value=2 raw="2"
  body[2]: ExpressionStatement[125,200]
    expression: CallExpression[125,199]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments[0]: MemberExpression[137,154]
        object: Identifier[137,147] name="globalThis"
        property: Identifier[148,154] name="leaked"
      arguments[1]: BinaryExpression[156,178] operator="in"
        left: Literal[156,164] value="leaked" raw="\"leaked\""
        right: Identifier[168,178] name="globalThis"
      arguments[2]: CallExpression[180,198]
        callee: MemberExpression[180,196]
          object: Identifier[180,190] name="globalThis"
          property: Identifier[191,196] name="named"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;function named(){return 2}console.log(globalThis.leaked,"leaked"in globalThis,globalThis.named());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;function named(){return 2}console.log(globalThis.leaked,"leaked"in globalThis,globalThis.named());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;function named(){return 2}console.log(globalThis.leaked,"leaked"in globalThis,globalThis.named());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;function named(){return 2}console.log(globalThis.leaked,"leaked"in globalThis,globalThis.named());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
function named(){return 2}console.log(globalThis.leaked,"leaked"in globalThis,globalThis.named())

```
