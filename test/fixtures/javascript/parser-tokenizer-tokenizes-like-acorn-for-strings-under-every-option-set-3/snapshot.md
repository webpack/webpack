## tokenizes: tokens

```
string[0,22|1,21]="\n\r\t\b\u000b\f\u0000'\\a" end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22] directive="\\n\\r\\t\\b\\v\\f\\0\\'\\\\\\a"
    expression: Literal[0,22] value="\n\r\t\b\u000b\f\u0000'\\a" raw="'\\n\\r\\t\\b\\v\\f\\0\\'\\\\\\a'"
```

## prints {"mode":"beautify"}: code

```
'\n\r\t\b\v\f\0\'\\\a';
```

## prints {"mode":"copy"}: code

```
'\n\r\t\b\v\f\0\'\\\a'
```
