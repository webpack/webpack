## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* num[8,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[8,10]
    expression: Literal[8,10] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
"/*a\rb*/ 42"
```
