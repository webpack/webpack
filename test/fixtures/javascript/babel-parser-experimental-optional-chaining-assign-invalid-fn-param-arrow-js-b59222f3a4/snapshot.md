## tokenizes: tokens

```
([0,1] name[1,2] ?.[2,4] name[4,5] )[5,6] =>[7,9] {[10,11] }[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12]
      params: ChainExpression[1,5]
        expression: MemberExpression[1,5] optional
          object: Identifier[1,2] name="a"
          property: Identifier[4,5] name="b"
      body: BlockStatement[10,12]
```

## parses: errors

```
warning[1,2]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:1)
```
