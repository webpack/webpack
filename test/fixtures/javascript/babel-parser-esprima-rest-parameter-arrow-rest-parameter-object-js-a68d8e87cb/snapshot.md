## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] ...[4,7] {[7,8] name[8,9] }[9,10] )[10,11] =>[12,14] name[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,16] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: RestElement[4,10]
        argument: ObjectPattern[7,10]
          properties: Property[8,9] shorthand kind="init"
            key: Identifier[8,9] name="b"
            value: Identifier[8,9] name="b"
      body: Identifier[15,16] name="c"
```

## prints {"mode":"beautify"}: code

```
(a, ...{ b }) => c;
```

## prints {"mode":"minify"}: code

```
(a,...{b})=>c;
```

## prints {"mode":"copy"}: code

```
(a, ...{b}) => c

```
