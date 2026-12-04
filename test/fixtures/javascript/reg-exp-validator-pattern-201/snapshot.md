## tokenizes: tokens

```
regexp[0,17|1,15|16,17]=/[\q{abc|def|}]/v ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: Literal[0,17] raw="/[\\q{abc|def|}]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\q{abc|def|}]/v;
```
