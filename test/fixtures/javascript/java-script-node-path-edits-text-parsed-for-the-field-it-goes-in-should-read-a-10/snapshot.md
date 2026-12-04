## tokenizes: tokens

```
string[0,3|1,2]="a" ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4] directive="a"
    expression: Literal[0,3] value="a" raw="\"a\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"a";
```
