## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,4] colon[4,5] left-curly-bracket[5,6] ident[6,7] right-curly-bracket[7,8] whitespace[8,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,8] block[5,8]
      prelude[0]: Ident[2,4] value="x-"
      prelude[1]: Colon[4,5] value=":"
```

## parses: errors

```
warning[7,8]:unexpected-right-curly-bracket warning[10,11]:unexpected-right-curly-bracket
```

## prints {"mode":"minify"}: code

```
a{x-:{b}c}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,8] block[5,8]
      prelude[0]: Ident[2,4] value="x-"
      prelude[1]: Colon[4,5] value=":"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: errors

```
warning[7,8]:unexpected-right-curly-bracket warning[10,11]:unexpected-right-curly-bracket
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,11] name="" source="a{x-:{b} c}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,11] name="" source="a{x-:{b} c}" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    QualifiedRule[2,8] name="" source="x-:{b}" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Ident[2,4] name="" source="x-" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Colon[4,5] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
