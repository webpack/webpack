## tokenizes: tokens

```
regexp[0,30|1,29]=/(a)(?:b)(?<name>c)\1\k<name>/ ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: Literal[0,30] raw="/(a)(?:b)(?<name>c)\\1\\k<name>/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(a)(?:b)(?<name>c)\1\k<name>/;
```
