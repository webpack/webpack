## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,10] )[10,11] }[12,13] =[14,15] {[16,17] }[17,18] )[18,19] =>[20,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ArrowFunctionExpression[0,25]
      params: AssignmentPattern[1,18]
        left: ObjectPattern[1,13]
          properties: Property[3,11] kind="init"
            key: Identifier[3,4] name="a"
            value: Identifier[7,10] name="foo"
        right: ObjectExpression[16,18]
      body: BlockStatement[23,25]
```

## parses: errors

```
warning[6,7]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:6)
```
