## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- name[78,81] name[82,91] =[92,93] num[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] name[109,118] )[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="script"
  body[0]: VariableDeclaration[78,96] kind="let"
    declarations: VariableDeclarator[82,95]
      id: Identifier[82,91] name="undefined"
      init: Literal[94,95] value=1 raw="1"
  body[1]: ExpressionStatement[97,120]
    expression: CallExpression[97,119]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: Identifier[109,118] name="undefined"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
let undefined=1;console.log(undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
let undefined=1;console.log(undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let undefined=1;console.log(undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
let undefined=1;console.log(undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
let undefined=1
console.log(undefined)

```
