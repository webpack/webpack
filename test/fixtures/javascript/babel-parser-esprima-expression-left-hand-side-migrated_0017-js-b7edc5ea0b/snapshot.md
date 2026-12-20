## tokenizes: tokens

```
name[0,8] ([8,9] num[9,11] )[11,12] .[12,13] name[13,21] ([21,22] num[22,24] ,[24,25] num[26,27] ,[27,28] num[29,31] )[31,32] .[32,33] name[33,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: MemberExpression[0,41]
      object: CallExpression[0,32]
        callee: MemberExpression[0,21]
          object: CallExpression[0,12]
            callee: Identifier[0,8] name="universe"
            arguments: Literal[9,11] value=42 raw="42"
          property: Identifier[13,21] name="galaxies"
        arguments[0]: Literal[22,24] value=14 raw="14"
        arguments[1]: Literal[26,27] value=3 raw="3"
        arguments[2]: Literal[29,31] value=77 raw="77"
      property: Identifier[33,41] name="milkyway"
```

## prints {"mode":"beautify"}: code

```
universe(42).galaxies(14, 3, 77).milkyway;
```

## prints {"mode":"minify"}: code

```
universe(42).galaxies(14,3,77).milkyway;
```

## prints {"mode":"copy"}: code

```
universe(42).galaxies(14, 3, 77).milkyway

```
