## tokenizes: tokens

```
comment[0,41|2,39|0,2]/* num[42,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[42,44]
    expression: Literal[42,44] value=42 raw="42"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
42;
```
