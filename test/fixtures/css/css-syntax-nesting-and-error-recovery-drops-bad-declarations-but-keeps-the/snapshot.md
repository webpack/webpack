## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## prints {"mode":"minify"}: code

```
a{color}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,10] name="" source="a{ color }" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,10] name="" source="a{ color }" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
