## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,16] ([16,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,10] name="enum"
      init: CallExpression[13,18]
        callee: Identifier[13,16] name="foo"
```

## parses: errors

```
warning[6,10]:unexpected-reserved-word warning[6,10]:strict-eval-arguments-binding
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'enum' is reserved (1:6)
```
