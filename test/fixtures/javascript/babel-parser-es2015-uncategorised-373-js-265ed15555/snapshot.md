## tokenizes: tokens

```
const[0,5] {[6,7] name[8,12] }[13,14] =[15,16] name[17,20] ([20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: ObjectPattern[6,14]
        properties: Property[8,12] shorthand kind="init"
          key: Identifier[8,12] name="enum"
          value: Identifier[8,12] name="enum"
      init: CallExpression[17,22]
        callee: Identifier[17,20] name="foo"
```

## parses: errors

```
warning[8,12]:unexpected-reserved-word warning[8,12]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:8)
```
