## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,87] =[88,89] num[90,91] ;[91,92] var[93,96] name[97,100] =[101,102] name[103,107] ;[107,108] var[109,112] name[113,117] =[118,119] name[120,128] ;[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,145] ([145,146] string[146,153|147,152]="value" )[153,154] ,[154,155] name[156,160] ([160,161] string[161,175|162,174]="return value" )[175,176] ([176,177] )[177,178] )[178,179] ;[179,180] end=181
```

## parses: tree

```
Program[0,181] sourceType="script"
  body[0]: VariableDeclaration[78,92] kind="var"
    declarations: VariableDeclarator[82,91]
      id: Identifier[82,87] name="value"
      init: Literal[90,91] value=1 raw="1"
  body[1]: VariableDeclaration[93,108] kind="var"
    declarations: VariableDeclarator[97,107]
      id: Identifier[97,100] name="run"
      init: Identifier[103,107] name="eval"
  body[2]: VariableDeclaration[109,129] kind="var"
    declarations: VariableDeclarator[113,128]
      id: Identifier[113,117] name="make"
      init: Identifier[120,128] name="Function"
  body[3]: ExpressionStatement[130,180]
    expression: CallExpression[130,179]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments[0]: CallExpression[142,154]
        callee: Identifier[142,145] name="run"
        arguments: Literal[146,153] value="value" raw="\"value\""
      arguments[1]: CallExpression[156,178]
        callee: CallExpression[156,176]
          callee: Identifier[156,160] name="make"
          arguments: Literal[161,175] value="return value" raw="\"return value\""
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var value=1;var run=eval;var make=Function;console.log(run("value"),make("return value")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var value=1,run=eval,make=Function;console.log(run("value"),make("return value")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var value=1,a=eval,e=Function;console.log(a("value"),e("return value")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var value=1,run=eval,make=Function;console.log(run("value"),make("return value")());
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var value=1,run=eval,make=Function
console.log(run("value"),make("return value")())

```
