## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-curly-bracket[6,7] ident[7,8] right-curly-bracket[8,9] whitespace[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--x" name[2,5] value[6,11]
      value[0]: SimpleBlock[6,9] value="{"
        value: Ident[7,8] value="b"
      value[1]: Whitespace[9,10] value=" "
      value[2]: Ident[10,11] value="c"
```

## prints {"mode":"minify"}: code

```
a{--x:{b}c}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--x" name[2,5] value[6,11]
      value[0]: SimpleBlock[6,9] value="{"
        value: Ident[7,8] value="b"
      value[1]: Whitespace[9,10] value=" "
      value[2]: Ident[10,11] value="c"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,12] name="" source="a{--x:{b} c}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,12] name="" source="a{--x:{b} c}" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Declaration[2,11] name="--x" source="--x:{b} c" childCount=3 fieldCount:prelude=0 fieldCount:value=3 fieldCount:declarations=0 fieldCount:rules=0
      SimpleBlock[6,9] name="" source="{b}" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
        Ident[7,8] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Whitespace[9,10] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Ident[10,11] name="" source="c" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
