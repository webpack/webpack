## tokenizes: tokens

```
at-keyword[0,2|1,2] right-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="x" name[1,2] block[4,6]
    prelude[0]: RightCurlyBracket[2,3] value="}"
    prelude[1]: Ident[3,4] value="y"
```

## prints {"mode":"minify"}: code

```
@x}y{}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="x" name[1,2] block[4,6]
    prelude[0]: RightCurlyBracket[2,3] value="}"
    prelude[1]: Ident[3,4] value="y"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,6] name="" source="@x}y{}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  AtRule[0,6] name="x" source="@x}y{}" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    RightCurlyBracket[2,3] name="" source="}" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Ident[3,4] name="" source="y" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
