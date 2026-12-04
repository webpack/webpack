## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] ([16,17] ([17,18] name[18,21] )[21,22] )[22,23] =>[24,26] {[27,28] }[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: VariableDeclaration[0,30] kind="var"
    declarations: VariableDeclarator[4,29]
      id: Identifier[4,7] name="foo"
      init: ArrowFunctionExpression[10,29] async
        params: Identifier[18,21] name="foo"
        body: BlockStatement[27,29]
```

## parses: errors

```
warning[17,18]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:17)
```
