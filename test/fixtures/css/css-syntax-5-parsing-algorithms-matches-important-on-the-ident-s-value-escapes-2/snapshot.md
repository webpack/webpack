## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,3] whitespace[3,4] delim[4,5] ident[5,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## parses: errors

```
error[17,17]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","flag:important"]}: tree

```
Declaration[0,17] name="a" important name[0,1] value[2,3]
  value: Ident[2,3] value="b"
```

## parses {"entry":"parseADeclaration","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","flag:important"]}: fields

```
Declaration[0,17] name="a" source="a:b !imp\\6f rtant" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0 flag:important=true
  Ident[2,3] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 flag:important=false
```
