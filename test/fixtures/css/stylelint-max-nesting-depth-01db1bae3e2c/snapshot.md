## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,15] colon[15,16] whitespace[16,17] number[17,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,22] block[6,22]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,21] block[10,21]
        prelude[0]: Ident[8,9] value="c"
        prelude[1]: Whitespace[9,10] value=" "
        declarations: Declaration[12,18] name="top" name[12,15] value[17,18]
          value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{c{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { c { top: 0; }}}
```
