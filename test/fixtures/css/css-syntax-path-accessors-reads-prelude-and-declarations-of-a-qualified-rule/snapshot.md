## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[3,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,14] name="margin" name[5,11] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
.b {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
.b{margin:0}
```

## prints {"visit":{"types":["QualifiedRule"],"fields":["childCount","fieldCount:declarations","fieldCount:rules"],"exit":false}}: visits

```
QualifiedRule[0,17] childCount=3 fieldCount:declarations=1 fieldCount:rules=0
```

## prints {"mode":"copy"}: code

```
.b { margin: 0; }
```
