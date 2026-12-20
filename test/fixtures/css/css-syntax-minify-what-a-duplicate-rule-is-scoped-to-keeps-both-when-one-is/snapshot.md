## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,22|14,22] whitespace[22,23] left-parenthesis[23,24] ident[24,25] colon[25,26] ident[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="media" name[1,6] block[12,57]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: AtRule[13,43] name="supports" name[14,22] block[28,43]
      prelude[0]: Whitespace[22,23] value=" "
      prelude[1]: SimpleBlock[23,28] value="("
        value[0]: Ident[24,25] value="a"
        value[1]: Colon[25,26] value=":"
        value[2]: Ident[26,27] value="b"
      rules: QualifiedRule[29,42] block[31,42]
        prelude[0]: Delim[29,30] value="."
        prelude[1]: Ident[30,31] value="a"
        declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
          value: Ident[38,41] value="red"
    rules[1]: QualifiedRule[43,56] block[45,56]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="a"
      declarations: Declaration[46,55] name="color" name[46,51] value[52,55]
        value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  @supports (a: b) {
    .a {
      color: red;
    }
  }
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{@supports(a:b){.a{color:red}}.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{@supports (a:b){.a{color:red}}.a{color:red}}
```
