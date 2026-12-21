## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,14|12,13] semicolon[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,14] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,14] value="x" value[12,13]
```

## prints {"mode":"beautify"}: code

```
@import url(x);

```

## prints {"mode":"minify"}: code

```
@import url(x);
```

## prints {"mode":"copy"}: code

```
@import url(x);
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
@import url(x);
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
AtRule[0,14] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/AtRule
```
