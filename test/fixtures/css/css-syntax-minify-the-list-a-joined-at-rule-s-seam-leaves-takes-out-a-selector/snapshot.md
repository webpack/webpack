## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] comma[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] right-curly-bracket[29,30] at-keyword[30,36|31,36] whitespace[36,37] ident[37,42] left-curly-bracket[42,43] delim[43,44] ident[44,45] comma[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,30] name="media" name[1,6] block[12,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,29] block[18,29]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      prelude[2]: Comma[15,16] value=","
      prelude[3]: Delim[16,17] value="."
      prelude[4]: Ident[17,18] value="b"
      declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
  rules[1]: AtRule[30,60] name="media" name[31,36] block[42,60]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: Ident[37,42] value="print"
    rules: QualifiedRule[43,59] block[48,59]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="b"
      prelude[2]: Comma[45,46] value=","
      prelude[3]: Delim[46,47] value="."
      prelude[4]: Ident[47,48] value="c"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a,
  .b {
    color: red;
  }
}
@media print {
  .b,
  .c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a,.b,.c{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{.a,.b{color:red}}@media print{.b,.c{color:red}}
```
