## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] delim[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] right-curly-bracket[36,37] at-keyword[37,47|38,47] whitespace[47,48] left-parenthesis[48,49] ident[49,54] delim[54,55] dimension[55,58|55,56|56,58]integer right-parenthesis[58,59] left-curly-bracket[59,60] delim[60,61] ident[61,62] left-curly-bracket[62,63] ident[63,68] colon[68,69] ident[69,72] right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: AtRule[0,37] name="container" name[1,10] block[22,37]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,22] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Delim[17,18] value=">"
      value[2]: Dimension[18,21] name="px" value=0 integer name[19,21] value[18,19]
    rules: QualifiedRule[23,36] block[25,36]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="b"
      declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
        value: Ident[32,35] value="red"
  rules[1]: AtRule[37,74] name="container" name[38,47] block[59,74]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: SimpleBlock[48,59] value="("
      value[0]: Ident[49,54] value="width"
      value[1]: Delim[54,55] value=">"
      value[2]: Dimension[55,58] name="px" value=0 integer name[56,58] value[55,56]
    rules: QualifiedRule[60,73] block[62,73]
      prelude[0]: Delim[60,61] value="."
      prelude[1]: Ident[61,62] value="a"
      declarations: Declaration[63,72] name="color" name[63,68] value[69,72]
        value: Ident[69,72] value="red"
```

## prints {"mode":"beautify"}: code

```
@container (width>0px) {
  .b {
    color: red;
  }
}
@container (width>0px) {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container(width>0px){.a,.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@container (width>0px){.b{color:red}}@container (width>0px){.a{color:red}}
```
