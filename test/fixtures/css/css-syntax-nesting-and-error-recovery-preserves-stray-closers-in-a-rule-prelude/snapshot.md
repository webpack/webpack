## tokenizes: tokens

```
ident[0,1] right-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[3,8]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: RightCurlyBracket[1,2] value="}"
    prelude[2]: Ident[2,3] value="b"
    declarations: Declaration[4,7] name="x" name[4,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
```

## parses: errors

```
warning[1,2]:unexpected-right-curly-bracket
```

## prints {"mode":"minify"}: code

```
a}b{x:1}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[3,8]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: RightCurlyBracket[1,2] value="}"
    prelude[2]: Ident[2,3] value="b"
    declarations: Declaration[4,7] name="x" name[4,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: errors

```
warning[1,2]:unexpected-right-curly-bracket
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,8] name="" source="a}b{x:1}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,8] name="" source="a}b{x:1}" childCount=3 fieldCount:prelude=3 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    RightCurlyBracket[1,2] name="" source="}" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Ident[2,3] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Declaration[4,7] name="x" source="x:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
      Number[6,7] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
