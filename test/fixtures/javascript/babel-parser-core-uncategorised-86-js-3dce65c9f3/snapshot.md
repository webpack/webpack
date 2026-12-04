## tokenizes: tokens

```
string[0,22|1,21]="\n\r\t\u000b\b\f\\'\"\u0000" end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22] directive="\\n\\r\\t\\v\\b\\f\\\\\\'\\\"\\0"
    expression: Literal[0,22] value="\n\r\t\u000b\b\f\\'\"\u0000" raw="\"\\n\\r\\t\\v\\b\\f\\\\\\'\\\"\\0\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"\n\r\t\v\b\f\\\'\"\0";
```
