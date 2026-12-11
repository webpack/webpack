## tokenizes: tokens

```
string[0,10|1,9]="a&b" end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10] directive="a\\u0026b"
    expression: Literal[0,10] value="a&b" raw="'a\\u0026b'"
```

## prints {"mode":"beautify"}: code

```
'a\u0026b';
```

## prints {"mode":"copy"}: code

```
'a\u0026b'
```
