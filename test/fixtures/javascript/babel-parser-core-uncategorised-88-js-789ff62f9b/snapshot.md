## tokenizes: tokens

```
string[0,6|1,5]="a" end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6] directive="\\x61"
    expression: Literal[0,6] value="a" raw="\"\\x61\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"\x61";
```
