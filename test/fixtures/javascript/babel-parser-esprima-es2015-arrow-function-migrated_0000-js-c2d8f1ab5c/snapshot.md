## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] string[6,12|7,11]="test" end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12] expression
      body: Literal[6,12] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
() => "test";
```

## prints {"mode":"minify"}: code

```
()=>"test";
```

## prints {"mode":"copy"}: code

```
() => "test"

```
