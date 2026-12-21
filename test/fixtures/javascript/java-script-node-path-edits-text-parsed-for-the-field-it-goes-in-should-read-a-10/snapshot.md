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

## prints {"mode":"beautify"}: code

```
"a";
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","with(b);"]}]}}: code

```
"a";with(b);
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","with(b);"]}]}}: visits

```
ExpressionStatement[0,4] !insert
```
