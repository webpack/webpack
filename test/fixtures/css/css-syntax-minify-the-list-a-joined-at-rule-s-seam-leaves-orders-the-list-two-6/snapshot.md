## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] ident[17,20] right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] at-keyword[36,45|37,45] whitespace[45,46] left-parenthesis[46,47] ident[47,52] colon[52,53] ident[53,56] right-parenthesis[56,57] left-curly-bracket[57,58] delim[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,66] colon[66,67] ident[67,70] right-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: AtRule[0,36] name="supports" name[1,9] block[21,36]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,21] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Ident[17,20] value="red"
    rules: QualifiedRule[22,35] block[24,35]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="b"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
  rules[1]: AtRule[36,72] name="supports" name[37,45] block[57,72]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: SimpleBlock[46,57] value="("
      value[0]: Ident[47,52] value="color"
      value[1]: Colon[52,53] value=":"
      value[2]: Ident[53,56] value="red"
    rules: QualifiedRule[58,71] block[60,71]
      prelude[0]: Delim[58,59] value="."
      prelude[1]: Ident[59,60] value="a"
      declarations: Declaration[61,70] name="color" name[61,66] value[67,70]
        value: Ident[67,70] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (color: red) {
  .b {
    color: red;
  }
}
@supports (color: red) {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(color:red){.a,.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (color:red){.b{color:red}}@supports (color:red){.a{color:red}}
```
