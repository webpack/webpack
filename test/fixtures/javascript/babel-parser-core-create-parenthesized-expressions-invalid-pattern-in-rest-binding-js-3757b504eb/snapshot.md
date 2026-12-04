## tokenizes: tokens

```
([0,1] [[1,2] ...[2,5] ([5,6] name[6,7] )[7,8] ][8,9] )[9,10] =>[11,13] {[14,15] }[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,16]
      params: ArrayPattern[1,9]
        elements: RestElement[2,8]
          argument: Identifier[6,7] name="a"
      body: BlockStatement[14,16]
```

## parses: errors

```
warning[5,6]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:5)
```
