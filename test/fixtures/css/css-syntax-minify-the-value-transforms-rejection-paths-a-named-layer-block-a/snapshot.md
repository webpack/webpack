## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] at-keyword[36,42|37,42] whitespace[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,18] name="layer" name[1,6] block[8,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,17] block[10,17]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
  rules[1]: AtRule[18,36] name="layer" name[19,24] block[26,36]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Ident[25,26] value="x"
    rules: QualifiedRule[27,35] block[28,35]
      prelude: Ident[27,28] value="b"
      declarations: Declaration[29,34] name="top" name[29,32] value[33,34]
        value: Number[33,34] value=0 integer value[33,34]
  rules[2]: AtRule[36,55] name="layer" name[37,42] block[44,55]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: Ident[43,44] value="x"
    rules: QualifiedRule[45,54] block[46,54]
      prelude: Ident[45,46] value="c"
      declarations: Declaration[47,53] name="left" name[47,51] value[52,53]
        value: Number[52,53] value=0 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
@layer x {
  a {
    top: 0;
  }
}
@layer x {
  b {
    top: 0;
  }
}
@layer x {
  c {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{a,b{top:0}c{left:0}}
```

## prints {"mode":"copy"}: code

```
@layer x{a{top:0}}@layer x{b{top:0}}@layer x{c{left:0}}
```
