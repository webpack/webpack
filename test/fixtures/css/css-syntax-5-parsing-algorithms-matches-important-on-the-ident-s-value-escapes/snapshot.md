## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,15] whitespace[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
```

## parses: errors

```
error[16,16]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","flag:important"]}: tree

```
Declaration[0,16] name="a" important name[0,1] value[2,3]
  value: Ident[2,3] value="b"
```

## parses {"entry":"parseADeclaration","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","flag:important"]}: fields

```
Declaration[0,16] name="a" source="a:b ! IMPORTANT " childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0 flag:important=true
  Ident[2,3] name="" source="b" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 flag:important=false
```
