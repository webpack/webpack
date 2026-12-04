## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] delim[9,10] delim[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[6,13]
```

## parses: errors

```
warning[12,13]:unexpected-right-curly-bracket
```

## prints {"mode":"minify"}: code

```
@media{!!!}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[6,13]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: errors

```
warning[12,13]:unexpected-right-curly-bracket
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,13] name="" source="@media{ !!! }" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  AtRule[0,13] name="media" source="@media{ !!! }" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
