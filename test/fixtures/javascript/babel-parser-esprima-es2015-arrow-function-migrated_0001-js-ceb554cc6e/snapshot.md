## tokenizes: tokens

```
name[0,1] =>[2,4] string[5,11|6,10]="test" end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ArrowFunctionExpression[0,11] expression
      params: Identifier[0,1] name="e"
      body: Literal[5,11] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
(e) => "test";
```

## prints {"mode":"minify"}: code

```
e=>"test";
```

## prints {"mode":"copy"}: code

```
e => "test"

```
