## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] .[12,13] name[13,27] ([27,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,30]
    expression: CallExpression[11,29]
      callee: MemberExpression[11,27]
        object: Identifier[11,12] name="a"
        property: Identifier[13,27] name="toLocaleString"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
a.toLocaleString();
```

## prints {"mode":"minify"}: code

```
var a=1;a.toLocaleString();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
1..toLocaleString();
```

## prints {"mode":"copy"}: code

```
var a = 1; a.toLocaleString();
```
