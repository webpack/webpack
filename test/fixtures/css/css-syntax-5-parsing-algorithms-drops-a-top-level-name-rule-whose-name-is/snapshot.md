## tokenizes: tokens

```
ident[0,3] colon[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[10,13] block[11,13]
    prelude: Ident[10,11] value="b"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[10,13] block[11,13]
    prelude: Ident[10,11] value="b"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,13] name="" source="--a:{x:1} b{}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[10,13] name="" source="b{}" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Ident[10,11] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
