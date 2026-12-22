## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,13] ([13,14] name[14,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,7] name="foo"
      init: CallExpression[10,18]
        callee: Identifier[10,13] name="bar"
        arguments: Identifier[14,17] name="baz"
```

## prints {"mode":"beautify"}: code

```
var foo = bar(baz);
```

## prints {"mode":"minify"}: code

```
var foo=bar(baz);
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    foo [4,7] <- 4#1
free: bar 10#1, baz 14#1
```
