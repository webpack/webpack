## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,23] name="nest" name[5,9] block[12,23]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="b"
      prelude[2]: Whitespace[11,12] value=" "
      declarations: Declaration[14,20] name="top" name[14,17] value[19,20]
        value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  @nest b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@nest b{top:0}}
```

## prints {"mode":"copy"}: code

```
a { @nest b { top: 0; }}
```
