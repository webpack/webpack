## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] at-keyword[7,12|8,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[6,13]
    rules: AtRule[7,12] name="page" name[8,12]
```

## prints {"mode":"minify"}: code

```
@media{@page}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[6,13]
    rules: AtRule[7,12] name="page" name[8,12]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,13] name="" source="@media{@page}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  AtRule[0,13] name="media" source="@media{@page}" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
    AtRule[7,12] name="page" source="@page" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
