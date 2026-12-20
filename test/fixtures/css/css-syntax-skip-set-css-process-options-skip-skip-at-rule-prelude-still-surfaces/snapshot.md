## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] semicolon[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,18] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="x.css" value[12,17]
```

## prints {"mode":"beautify"}: code

```
@import url(x.css);

```

## prints {"skip":{"atRulePrelude":true},"visit":{"types":["Url"],"fields":["value"],"exit":false}}: visits

```
Url[8,18] value="x.css"
```

## prints {"mode":"minify"}: code

```
@import url(x.css);
```

## prints {"mode":"copy"}: code

```
@import url(x.css);
```
