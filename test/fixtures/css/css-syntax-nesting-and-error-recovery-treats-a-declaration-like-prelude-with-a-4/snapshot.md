## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,8] whitespace[8,9] colon[9,10] whitespace[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,17] name="--foo" name[3,8] value[11,16]
      value: SimpleBlock[11,16] value="{"
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Number[14,15] value=1 integer value[14,15]
```

## prints {"mode":"minify"}: code

```
a{--foo:{a:1}}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,17] name="--foo" name[3,8] value[11,16]
      value: SimpleBlock[11,16] value="{"
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Number[14,15] value=1 integer value[14,15]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,18] name="" source="a{ --foo : {a:1} }" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,18] name="" source="a{ --foo : {a:1} }" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Declaration[3,17] name="--foo" source="--foo : {a:1} " childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
      SimpleBlock[11,16] name="" source="{a:1}" childCount=3 fieldCount:prelude=0 fieldCount:value=3 fieldCount:declarations=0 fieldCount:rules=0
        Ident[12,13] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
        Colon[13,14] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
        Number[14,15] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
