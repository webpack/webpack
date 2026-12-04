## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] delim[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="media" name[1,6] block[6,10]
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## prints {"mode":"minify"}: code

```
@media{.a}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="media" name[1,6] block[6,10]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,10] name="" source="@media{.a}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  AtRule[0,10] name="media" source="@media{.a}" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
