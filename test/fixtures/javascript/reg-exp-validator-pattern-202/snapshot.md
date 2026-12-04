## tokenizes: tokens

```
regexp[0,21|1,19|20,21]=/[\q{abc}--\q{abc}]/v ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: Literal[0,21] raw="/[\\q{abc}--\\q{abc}]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\q{abc}--\q{abc}]/v;
```
