## tokenizes: tokens

```
var[0,3] name[4,11] =[11,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] num[26,27] )[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,11] name="console"
      init: Identifier[12,13] name="k"
  body[1]: ExpressionStatement[14,29]
    expression: CallExpression[14,28]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var console = k;
console.log(1);
```

## prints {"mode":"minify"}: code

```
var console=k;console.log(1);
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
var console=k;console.log(1);
```

## prints {"mode":"copy"}: code

```
var console=k;console.log(1);
```
