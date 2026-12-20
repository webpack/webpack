## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] string[7,13|8,12]="test" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,13] expression
      params: Identifier[1,2] name="e"
      body: Literal[7,13] value="test" raw="\"test\""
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
(e) => "test"

```
