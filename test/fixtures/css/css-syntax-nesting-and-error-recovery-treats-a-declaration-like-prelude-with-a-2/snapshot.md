## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,6] colon[6,7] whitespace[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[3,17] block[12,17]
      prelude[0]: Ident[3,6] value="foo"
      prelude[1]: Colon[6,7] value=":"
      prelude[2]: Whitespace[7,8] value=" "
      prelude[3]: Ident[8,11] value="bar"
      prelude[4]: Whitespace[11,12] value=" "
      declarations: Declaration[13,16] name="c" name[13,14] value[15,16]
        value: Number[15,16] value=1 integer value[15,16]
```

## prints {"mode":"minify"}: code

```
a{foo: bar{c:1}}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[3,17] block[12,17]
      prelude[0]: Ident[3,6] value="foo"
      prelude[1]: Colon[6,7] value=":"
      prelude[2]: Whitespace[7,8] value=" "
      prelude[3]: Ident[8,11] value="bar"
      prelude[4]: Whitespace[11,12] value=" "
      declarations: Declaration[13,16] name="c" name[13,14] value[15,16]
        value: Number[15,16] value=1 integer value[15,16]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,19] name="" source="a{ foo: bar {c:1} }" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,19] name="" source="a{ foo: bar {c:1} }" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    QualifiedRule[3,17] name="" source="foo: bar {c:1}" childCount=5 fieldCount:prelude=5 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
      Ident[3,6] name="" source="foo" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Colon[6,7] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Whitespace[7,8] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Ident[8,11] name="" source="bar" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Whitespace[11,12] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Declaration[13,16] name="c" source="c:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
        Number[15,16] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
