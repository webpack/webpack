## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,113] .[113,114] name[114,121] ([121,122] this[122,126] )[126,127] .[127,128] name[128,135] ([135,136] string[136,144|137,143]="leaked" )[144,145] ==/!=/===/!==[146,149] +/-[150,151] num[151,152] )[152,153] ;[153,154] end=155
```

## parses: tree

```
Program[0,155] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: ExpressionStatement[94,154]
    expression: CallExpression[94,153]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: BinaryExpression[106,152] operator="!=="
        left: CallExpression[106,145]
          callee: MemberExpression[106,135]
            object: CallExpression[106,127]
              callee: MemberExpression[106,121]
                object: Identifier[106,113] name="Reflect"
                property: Identifier[114,121] name="ownKeys"
              arguments: ThisExpression[122,126]
            property: Identifier[128,135] name="indexOf"
          arguments: Literal[136,144] value="leaked" raw="\"leaked\""
        right: UnaryExpression[150,152] prefix operator="-"
          argument: Literal[151,152] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;console.log(Reflect.ownKeys(this).indexOf("leaked")!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;console.log(Reflect.ownKeys(this).indexOf("leaked")!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;console.log(Reflect.ownKeys(this).indexOf("leaked")!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;console.log(Reflect.ownKeys(this).indexOf("leaked")!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
console.log(Reflect.ownKeys(this).indexOf("leaked")!==-1)

```
