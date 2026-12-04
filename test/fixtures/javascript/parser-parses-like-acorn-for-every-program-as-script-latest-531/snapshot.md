## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,22] =[23,24] {[25,26] name[27,32] }[33,34] ;[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,37]
      body: ExpressionStatement[21,35]
        expression: AssignmentExpression[21,34] operator="="
          left: Identifier[21,22] name="x"
          right: ObjectExpression[25,34]
            properties: Property[27,32] shorthand kind="init"
              key: Identifier[27,32] name="await"
              value: Identifier[27,32] name="await"
```

## parses: errors

```
warning[27,32]:await-binding-identifier warning[27,32]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:27)
```
