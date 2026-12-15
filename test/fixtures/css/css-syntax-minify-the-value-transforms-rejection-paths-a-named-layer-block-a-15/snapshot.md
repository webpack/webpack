## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] delim[11,12] ident[12,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] at-keyword[30,36|31,36] whitespace[36,37] ident[37,41] left-curly-bracket[41,42] at-keyword[42,48|43,48] whitespace[48,49] ident[49,56] left-curly-bracket[56,57] delim[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,63] colon[63,64] dimension[64,67|64,65|65,67]integer right-curly-bracket[67,68] right-curly-bracket[68,69] right-curly-bracket[69,70] at-keyword[70,76|71,76] whitespace[76,77] ident[77,81] delim[81,82] ident[82,89] left-curly-bracket[89,90] delim[90,91] ident[91,92] left-curly-bracket[92,93] ident[93,96] colon[96,97] dimension[97,100|97,98|98,100]integer right-curly-bracket[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules[0]: AtRule[0,30] name="layer" name[1,6] block[19,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    prelude[2]: Delim[11,12] value="."
    prelude[3]: Ident[12,19] value="support"
    rules: QualifiedRule[20,29] block[22,29]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="a"
      declarations: Declaration[23,28] name="top" name[23,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
  rules[1]: AtRule[30,70] name="layer" name[31,36] block[41,70]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: Ident[37,41] value="base"
    rules: AtRule[42,69] name="layer" name[43,48] block[56,69]
      prelude[0]: Whitespace[48,49] value=" "
      prelude[1]: Ident[49,56] value="support"
      rules: QualifiedRule[57,68] block[59,68]
        prelude[0]: Delim[57,58] value="."
        prelude[1]: Ident[58,59] value="b"
        declarations: Declaration[60,67] name="top" name[60,63] value[64,67]
          value: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
  rules[2]: AtRule[70,102] name="layer" name[71,76] block[89,102]
    prelude[0]: Whitespace[76,77] value=" "
    prelude[1]: Ident[77,81] value="base"
    prelude[2]: Delim[81,82] value="."
    prelude[3]: Ident[82,89] value="support"
    rules: QualifiedRule[90,101] block[92,101]
      prelude[0]: Delim[90,91] value="."
      prelude[1]: Ident[91,92] value="c"
      declarations: Declaration[93,100] name="top" name[93,96] value[97,100]
        value: Dimension[97,100] name="px" value=2 integer name[98,100] value[97,98]
```

## prints {"mode":"beautify"}: code

```
@layer base.support {
  .a {
    top: 0;
  }
}
@layer base {
  @layer support {
    .b {
      top: 1px;
    }
  }
}
@layer base.support {
  .c {
    top: 2px;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base.support{.a{top:0}}@layer base{@layer support{.b{top:1px}}}@layer base.support{.c{top:2px}}
```

## prints {"mode":"copy"}: code

```
@layer base.support{.a{top:0}}@layer base{@layer support{.b{top:1px}}}@layer base.support{.c{top:2px}}
```
