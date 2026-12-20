## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,32] semicolon[32,33] whitespace[33,34] ident[34,44] colon[44,45] whitespace[45,46] url[46,59|50,58] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,32] name="background-repeat" name[4,21] value[23,32]
      value: Ident[23,32] value="no-repeat"
    declarations[1]: Declaration[34,59] name="background" name[34,44] value[46,59]
      value: Url[46,59] value="lion.png" value[50,58]
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: no-repeat;
  background: url(lion.png);
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:no-repeat;background:url(lion.png)}
```

## prints {"mode":"copy"}: code

```
a { background-repeat: no-repeat; background: url(lion.png); }
```
