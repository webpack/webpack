## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ,[3,4] ...[4,7] name[7,8] }[8,9] )[9,10] =>[11,13] num[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params: ObjectPattern[1,9]
        properties[0]: Property[2,3] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: Identifier[2,3] name="a"
        properties[1]: RestElement[4,8]
          argument: Identifier[7,8] name="b"
      body: Literal[14,15] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ a, ...b }) => 0;
```

## prints {"mode":"minify"}: code

```
({a,...b})=>0;
```

## prints {"mode":"copy"}: code

```
({a,...b}) => 0;

```
