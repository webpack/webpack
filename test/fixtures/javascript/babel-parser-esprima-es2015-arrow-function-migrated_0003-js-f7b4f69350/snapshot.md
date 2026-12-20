## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] =>[7,9] string[10,16|11,15]="test" end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,16] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[4,5] name="b"
      body: Literal[10,16] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
(a, b) => "test";
```

## prints {"mode":"minify"}: code

```
(a,b)=>"test";
```

## prints {"mode":"copy"}: code

```
(a, b) => "test"

```
