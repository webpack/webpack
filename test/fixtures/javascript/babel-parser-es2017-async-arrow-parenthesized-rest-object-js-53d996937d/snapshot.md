## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] ([16,17] {[17,18] ...[18,21] ([21,22] name[22,25] )[25,26] }[26,27] )[27,28] =>[29,31] {[32,33] }[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: VariableDeclaration[0,35] kind="var"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,7] name="foo"
      init: ArrowFunctionExpression[10,34] async
        params: ObjectPattern[17,27]
          properties: RestElement[18,26]
            argument: Identifier[22,25] name="foo"
        body: BlockStatement[32,34]
```

## parses: errors

```
warning[21,22]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:21)
```
