## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,11] colon[11,12] whitespace[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,19] name="--custom" name[3,11] value[13,18]
      value: SimpleBlock[13,18] value="{"
        value[0]: Ident[14,15] value="a"
        value[1]: Colon[15,16] value=":"
        value[2]: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"minify"}: code

```
a{--custom:{a:1}}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,19] name="--custom" name[3,11] value[13,18]
      value: SimpleBlock[13,18] value="{"
        value[0]: Ident[14,15] value="a"
        value[1]: Colon[15,16] value=":"
        value[2]: Number[16,17] value=1 integer value[16,17]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,20] name="" source="a{ --custom: {a:1} }" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,20] name="" source="a{ --custom: {a:1} }" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Declaration[3,19] name="--custom" source="--custom: {a:1} " childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
      SimpleBlock[13,18] name="" source="{a:1}" childCount=3 fieldCount:prelude=0 fieldCount:value=3 fieldCount:declarations=0 fieldCount:rules=0
        Ident[14,15] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
        Colon[15,16] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
        Number[16,17] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
