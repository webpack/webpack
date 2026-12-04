## tokenizes: tokens

```
ident[0,5] colon[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[6,11]
    prelude[0]: Ident[0,5] value="-a"
    prelude[1]: Colon[5,6] value=":"
    declarations: Declaration[7,10] name="x" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"minify"}: code

```
-a:{x:1}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[6,11]
    prelude[0]: Ident[0,5] value="-a"
    prelude[1]: Colon[5,6] value=":"
    declarations: Declaration[7,10] name="x" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,11] name="" source="-\\61 :{x:1}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,11] name="" source="-\\61 :{x:1}" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Ident[0,5] name="" source="-\\61 " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Colon[5,6] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Declaration[7,10] name="x" source="x:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
      Number[9,10] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
