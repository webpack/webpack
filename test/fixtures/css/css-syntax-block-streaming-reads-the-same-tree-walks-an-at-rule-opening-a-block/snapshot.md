## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,8|3,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,15] name="media" name[3,8] block[10,15]
      prelude[0]: Whitespace[8,9] value=" "
      prelude[1]: Ident[9,10] value="s"
      declarations: Declaration[11,14] name="b" name[11,12] value[13,14]
        value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"minify"}: code

```
a{@media s{b:1}}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,15] name="media" name[3,8] block[10,15]
      prelude[0]: Whitespace[8,9] value=" "
      prelude[1]: Ident[9,10] value="s"
      declarations: Declaration[11,14] name="b" name[11,12] value[13,14]
        value: Number[13,14] value=1 integer value[13,14]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,16] name="" source="a{@media s{b:1}}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,16] name="" source="a{@media s{b:1}}" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    AtRule[2,15] name="media" source="@media s{b:1}" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
      Whitespace[8,9] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Ident[9,10] name="" source="s" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
      Declaration[11,14] name="b" source="b:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
        Number[13,14] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"walk"}}: visits

```
["visitors","AtRule","Declaration","QualifiedRule"]
["QualifiedRule",["child",[0],{"@":1}],["source",[{"@":1}],"a"]]
["AtRule",["name",[],"media"]]
["Declaration",["name",[],"b"]]
```
