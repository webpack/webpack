## tokenizes: tokens

```
comment[0,16|2,16|0,2]// num[17,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[17,19]
    expression: Literal[17,19] value=42 raw="42"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
42;
```
