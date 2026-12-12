## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] )[3,4] =>[4,6] num[6,7] ;[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrowFunctionExpression[0,7] expression
      params: ObjectPattern[1,3]
      body: Literal[6,7] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({}) => 0;
```

## prints {"mode":"minify"}: code

```
({})=>0;
```

## prints {"mode":"copy"}: code

```
({})=>0;

```
