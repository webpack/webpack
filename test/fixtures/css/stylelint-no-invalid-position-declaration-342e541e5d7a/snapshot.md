## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] semicolon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[14,30]
    prelude[0]: Ident[0,5] value="color"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,10] value="red"
    prelude[4]: Semicolon[10,11] value=";"
    prelude[5]: Whitespace[11,12] value="\n"
    prelude[6]: Ident[12,13] value="a"
    prelude[7]: Whitespace[13,14] value=" "
    declarations: Declaration[16,27] name="color" name[16,21] value[23,27]
      value: Ident[23,27] value="blue"
```

## prints {"mode":"beautify"}: code

```
color: red; a {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
color: red;a{color:blue}
```

## prints {"mode":"copy"}: code

```
color: red;
a { color: blue; }
```
