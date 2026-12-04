## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] ([10,11] ([11,12] name[12,15] )[15,16] )[16,17] =>[18,20] {[21,22] }[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,7] name="foo"
      init: ArrowFunctionExpression[10,23]
        params: Identifier[12,15] name="foo"
        body: BlockStatement[21,23]
```

## parses: errors

```
warning[11,12]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:11)
```
