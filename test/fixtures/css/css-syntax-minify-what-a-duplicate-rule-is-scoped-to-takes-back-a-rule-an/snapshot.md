## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] hash[35,39|36,39] right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[12,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
    rules[1]: QualifiedRule[26,40] block[28,40]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="b"
      declarations: Declaration[29,39] name="color" name[29,34] value[35,39]
        value: Hash[35,39] value="00f" name[36,39]
    rules[2]: QualifiedRule[40,53] block[42,53]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="a"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a {
    color: red;
  }
  .b {
    color: #00f;
  }
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.b{color:#00f}.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{.a{color:red}.b{color:#00f}.a{color:red}}
```
