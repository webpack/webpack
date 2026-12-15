## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] at-keyword[12,18|13,18] whitespace[18,19] ident[19,26] left-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] at-keyword[38,44|39,44] whitespace[44,45] ident[45,49] delim[49,50] ident[50,57] left-curly-bracket[57,58] delim[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,64] colon[64,65] dimension[65,68|65,66|66,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] at-keyword[70,76|71,76] whitespace[76,77] ident[77,81] left-curly-bracket[81,82] at-keyword[82,88|83,88] whitespace[88,89] ident[89,96] left-curly-bracket[96,97] delim[97,98] ident[98,99] left-curly-bracket[99,100] ident[100,103] colon[103,104] dimension[104,107|104,105|105,107]integer right-curly-bracket[107,108] right-curly-bracket[108,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules[0]: AtRule[0,38] name="layer" name[1,6] block[11,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: AtRule[12,37] name="layer" name[13,18] block[26,37]
      prelude[0]: Whitespace[18,19] value=" "
      prelude[1]: Ident[19,26] value="support"
      rules: QualifiedRule[27,36] block[29,36]
        prelude[0]: Delim[27,28] value="."
        prelude[1]: Ident[28,29] value="a"
        declarations: Declaration[30,35] name="top" name[30,33] value[34,35]
          value: Number[34,35] value=0 integer value[34,35]
  rules[1]: AtRule[38,70] name="layer" name[39,44] block[57,70]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: Ident[45,49] value="base"
    prelude[2]: Delim[49,50] value="."
    prelude[3]: Ident[50,57] value="support"
    rules: QualifiedRule[58,69] block[60,69]
      prelude[0]: Delim[58,59] value="."
      prelude[1]: Ident[59,60] value="b"
      declarations: Declaration[61,68] name="top" name[61,64] value[65,68]
        value: Dimension[65,68] name="px" value=1 integer name[66,68] value[65,66]
  rules[2]: AtRule[70,110] name="layer" name[71,76] block[81,110]
    prelude[0]: Whitespace[76,77] value=" "
    prelude[1]: Ident[77,81] value="base"
    rules: AtRule[82,109] name="layer" name[83,88] block[96,109]
      prelude[0]: Whitespace[88,89] value=" "
      prelude[1]: Ident[89,96] value="support"
      rules: QualifiedRule[97,108] block[99,108]
        prelude[0]: Delim[97,98] value="."
        prelude[1]: Ident[98,99] value="c"
        declarations: Declaration[100,107] name="top" name[100,103] value[104,107]
          value: Dimension[104,107] name="px" value=2 integer name[105,107] value[104,105]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  @layer support {
    .a {
      top: 0;
    }
  }
}
@layer base.support {
  .b {
    top: 1px;
  }
}
@layer base {
  @layer support {
    .c {
      top: 2px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{@layer support{.a{top:0}}}@layer base.support{.b{top:1px}}@layer base{@layer support{.c{top:2px}}}
```

## prints {"mode":"copy"}: code

```
@layer base{@layer support{.a{top:0}}}@layer base.support{.b{top:1px}}@layer base{@layer support{.c{top:2px}}}
```
