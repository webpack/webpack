## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] ([5,6] name[6,7] )[7,8] )[8,9] =>[10,12] num[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,14] expression
        params: Identifier[6,7] name="a"
        body: Literal[13,14] value=1 raw="1"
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
