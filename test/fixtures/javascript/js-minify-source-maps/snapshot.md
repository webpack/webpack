## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,18] .[18,19] name[19,22] ([22,23] name[23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,26]
    expression: CallExpression[11,25]
      callee: MemberExpression[11,22]
        object: Identifier[11,18] name="console"
        property: Identifier[19,22] name="log"
      arguments: Identifier[23,24] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 1;
console.log(x);
```

## prints {"mode":"minify"}: code

```
var x=1;console.log(x);
```

## prints {"mode":"copy"}: code

```
var x = 1; console.log(x);

```

## prints {"print":"jsMinify","minimizer":{"asset":"a.js","extractComments":false}}: code

```
var x=1;console.log(x);
```
