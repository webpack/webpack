## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] left-curly-bracket[8,9] ident[9,10] right-curly-bracket[10,11] whitespace[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,7] value[8,13]
      value[0]: SimpleBlock[8,11] value="{"
        value: Ident[9,10] value="b"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,13] value="c"
```

## prints {"mode":"minify"}: code

```
a{--x:{b}c}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,7] value[8,13]
      value[0]: SimpleBlock[8,11] value="{"
        value: Ident[9,10] value="b"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,13] value="c"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,14] name="" source="a{\\2d-x:{b} c}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,14] name="" source="a{\\2d-x:{b} c}" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Declaration[2,13] name="--x" source="\\2d-x:{b} c" childCount=3 fieldCount:prelude=0 fieldCount:value=3 fieldCount:declarations=0 fieldCount:rules=0
      SimpleBlock[8,11] name="" source="{b}" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
        Ident[9,10] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Whitespace[11,12] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Ident[12,13] name="" source="c" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
