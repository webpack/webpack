## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## prints {"mode":"minify"}: code

```
a{b}
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: tree

```
Stylesheet[0,3]
  rules: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAStylesheet","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules"]}: fields

```
Stylesheet[0,3] name="" source="a{b" childCount=1 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=1
  QualifiedRule[0,3] name="" source="a{b" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
    Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0
```
