## tokenizes: tokens

```
name[0,1] ([1,2] !/~[2,3] name[3,16]="Infinity" ,[16,17] typeof[17,23] name[24,32]="NaN" )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,33]
      callee: Identifier[0,1] name="f"
      arguments[0]: UnaryExpression[2,16] prefix operator="!"
        argument: Identifier[3,16] name="Infinity"
      arguments[1]: UnaryExpression[17,32] prefix operator="typeof"
        argument: Identifier[24,32] name="NaN"
```

## prints {"mode":"beautify"}: code

```
f(!Infinity, typeof NaN);
```

## prints {"mode":"minify"}: code

```
f(!Infinity,typeof NaN);
```

## prints {"mode":"minify","compress":{}}: code

```
f(!1,"number");
```

## prints {"mode":"copy"}: code

```
f(!\u0049nfinity,typeof \u004eaN)
```
