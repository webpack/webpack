## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,8] )[8,9] }[10,11] )[11,12] =>[13,15] num[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ArrowFunctionExpression[0,17] expression
      params: ObjectPattern[1,11]
        properties: Property[3,9] kind="init"
          key: Identifier[3,4] name="a"
          value: Identifier[7,8] name="b"
      body: Literal[16,17] value=1 raw="1"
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
