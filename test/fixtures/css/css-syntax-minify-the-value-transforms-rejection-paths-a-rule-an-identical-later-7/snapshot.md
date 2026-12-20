## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] colon[22,23] ident[23,31] left-curly-bracket[31,32] ident[32,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] right-curly-bracket[38,39] at-keyword[39,45|40,45] whitespace[45,46] ident[46,47] left-curly-bracket[47,48] delim[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,54] colon[54,55] dimension[55,58|55,56|56,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] at-keyword[60,66|61,66] whitespace[66,67] ident[67,68] left-curly-bracket[68,69] delim[69,70] ident[70,71] colon[71,72] ident[72,80] left-curly-bracket[80,81] ident[81,84] colon[84,85] number[85,86]integer right-curly-bracket[86,87] right-curly-bracket[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: AtRule[0,89] name="media" name[1,6] block[10,89]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,39] name="layer" name[12,17] block[19,39]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,38] block[31,38]
        prelude[0]: Delim[20,21] value="."
        prelude[1]: Ident[21,22] value="a"
        prelude[2]: Colon[22,23] value=":"
        prelude[3]: Ident[23,31] value="disabled"
        declarations: Declaration[32,37] name="top" name[32,35] value[36,37]
          value: Number[36,37] value=0 integer value[36,37]
    rules[1]: AtRule[39,60] name="layer" name[40,45] block[47,60]
      prelude[0]: Whitespace[45,46] value=" "
      prelude[1]: Ident[46,47] value="y"
      rules: QualifiedRule[48,59] block[50,59]
        prelude[0]: Delim[48,49] value="."
        prelude[1]: Ident[49,50] value="q"
        declarations: Declaration[51,58] name="top" name[51,54] value[55,58]
          value: Dimension[55,58] name="px" value=1 integer name[56,58] value[55,56]
    rules[2]: AtRule[60,88] name="layer" name[61,66] block[68,88]
      prelude[0]: Whitespace[66,67] value=" "
      prelude[1]: Ident[67,68] value="x"
      rules: QualifiedRule[69,87] block[80,87]
        prelude[0]: Delim[69,70] value="."
        prelude[1]: Ident[70,71] value="b"
        prelude[2]: Colon[71,72] value=":"
        prelude[3]: Ident[72,80] value="disabled"
        declarations: Declaration[81,86] name="top" name[81,84] value[85,86]
          value: Number[85,86] value=0 integer value[85,86]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    .a:disabled {
      top: 0;
    }
  }
  @layer y {
    .q {
      top: 1px;
    }
  }
  @layer x {
    .b:disabled {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer x{.a:disabled,.b:disabled{top:0}}@layer y{.q{top:1px}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{.a:disabled{top:0}}@layer y{.q{top:1px}}@layer x{.b:disabled{top:0}}}
```
