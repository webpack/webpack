## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] at-keyword[28,34|29,34] whitespace[34,35] ident[35,36] semicolon[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,45] left-curly-bracket[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,53] colon[53,54] number[54,55]integer right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[9,28] name="layer" name[10,15] block[17,28]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,17] value="a"
    rules: QualifiedRule[18,27] block[20,27]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="p"
      declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
  rules[2]: AtRule[28,36] name="layer" name[29,34]
    prelude[0]: Whitespace[34,35] value=" "
    prelude[1]: Ident[35,36] value="a"
  rules[3]: AtRule[37,57] name="layer" name[38,43] block[45,57]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Ident[44,45] value="a"
    rules: QualifiedRule[46,56] block[48,56]
      prelude[0]: Delim[46,47] value="."
      prelude[1]: Ident[47,48] value="q"
      declarations: Declaration[49,55] name="left" name[49,53] value[54,55]
        value: Number[54,55] value=0 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
@layer a;
@layer a {
  .p {
    top: 0;
  }
}
@layer a;
@layer a {
  .q {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.p{top:0}.q{left:0}}@layer a;
```

## prints {"mode":"copy"}: code

```
@layer a;@layer a{.p{top:0}}@layer a;@layer a{.q{left:0}}
```
