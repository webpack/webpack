## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] string[6,12|7,11]="test" end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12] expression
      body: Literal[6,12] value="test" raw="\"test\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
()=>"test";
```
