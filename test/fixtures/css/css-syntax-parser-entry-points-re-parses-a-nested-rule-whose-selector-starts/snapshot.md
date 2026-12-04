## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] ident[8,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[13,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,12] value="span"
    prelude[5]: Whitespace[12,13] value=" "
    declarations: Declaration[15,26] name="color" name[15,20] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"minify"}: code

```
a:hover span{color:red}
```

## parses {"entry":"parseABlocksContents","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
QualifiedRule[0,27] block[13,27]
  prelude[0]: Ident[0,1] value="a"
  prelude[1]: Colon[1,2] value=":"
  prelude[2]: Ident[2,7] value="hover"
  prelude[3]: Whitespace[7,8] value=" "
  prelude[4]: Ident[8,12] value="span"
  prelude[5]: Whitespace[12,13] value=" "
  declarations: Declaration[15,26] name="color" name[15,20] value[22,25]
    value: Ident[22,25] value="red"
```

## parses {"entry":"parseABlocksContents","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
QualifiedRule[0,27] name="" source="a:hover span { color: red }" childCount=6 fieldCount:prelude=6 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
  Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
  Colon[1,2] name="" source=":" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
  Ident[2,7] name="" source="hover" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
  Whitespace[7,8] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
  Ident[8,12] name="" source="span" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
  Whitespace[12,13] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
  Declaration[15,26] name="color" source="color: red " childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
    Ident[22,25] name="" source="red" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
