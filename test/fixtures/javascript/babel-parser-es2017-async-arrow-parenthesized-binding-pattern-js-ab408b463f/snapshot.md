## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] ([16,17] [[17,18] ([18,19] name[19,22] )[22,23] ][23,24] )[24,25] =>[26,28] {[29,30] }[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: VariableDeclaration[0,32] kind="var"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,7] name="foo"
      init: ArrowFunctionExpression[10,31] async
        params: ArrayPattern[17,24]
          elements: Identifier[19,22] name="foo"
        body: BlockStatement[29,31]
```

## parses: errors

```
warning[18,19]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:18)
```
