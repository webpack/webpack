## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,14] block[9,14]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,9] value="hover"
      declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
        value: Number[12,13] value=1 integer value[12,13]
```

## prints {"mode":"minify"}: code

```
a{&:hover{x:1}}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,14] block[9,14]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,9] value="hover"
      declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
        value: Number[12,13] value=1 integer value[12,13]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,15] name="" source="a{&:hover{x:1}}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,15] name="" source="a{&:hover{x:1}}" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    QualifiedRule[2,14] name="" source="&:hover{x:1}" childCount=3 fieldCount:prelude=3 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
      Delim[2,3] name="" source="&" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Colon[3,4] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Ident[4,9] name="" source="hover" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Declaration[10,13] name="x" source="x:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
        Number[12,13] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
