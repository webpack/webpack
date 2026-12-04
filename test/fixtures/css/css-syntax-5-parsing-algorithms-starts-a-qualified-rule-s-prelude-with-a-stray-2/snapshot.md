## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] colon[2,3] number[3,4]integer right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[0,5]
    declarations: Declaration[1,4] name="x" name[1,2] value[3,4]
      value: Number[3,4] value=1 integer value[3,4]
```

## prints {"mode":"minify"}: code

```
{x:1}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[0,5]
    declarations: Declaration[1,4] name="x" name[1,2] value[3,4]
      value: Number[3,4] value=1 integer value[3,4]
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,5] name="" source="{x:1}" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,5] name="" source="{x:1}" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0
    Declaration[1,4] name="x" source="x:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0
      Number[3,4] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
