## tokenizes: tokens

```
whitespace[0,2] ident[2,3] comment[3,7|5,5|3,5]/* whitespace[7,8] colon[8,9] comment[9,13|11,11|9,11]/* whitespace[13,14] ident[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","flag:important"]}: tree

```
Declaration[2,15] name="a" name[2,3] value[14,15]
  value: Ident[14,15] value="b"
```

## parses {"entry":"parseADeclaration","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","flag:important"]}: fields

```
Declaration[2,15] name="a" source="a/**/ :/**/ b" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0 flag:important=false
  Ident[14,15] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 flag:important=false
```
