## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,10] .[10,11] name[11,14] )[14,15] }[16,17] =[18,19] {[20,21] }[21,22] )[22,23] =>[24,26] {[27,28] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: ArrowFunctionExpression[0,29]
      params: AssignmentPattern[1,22]
        left: ObjectPattern[1,17]
          properties: Property[3,15] kind="init"
            key: Identifier[3,4] name="a"
            value: MemberExpression[7,14]
              object: Identifier[7,10] name="foo"
              property: Identifier[11,14] name="qux"
        right: ObjectExpression[20,22]
      body: BlockStatement[27,29]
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
