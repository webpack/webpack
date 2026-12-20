## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[12,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
    rules[1]: QualifiedRule[26,38] block[28,38]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="b"
      declarations: Declaration[29,37] name="margin" name[29,35] value[36,37]
        value: Number[36,37] value=0 integer value[36,37]
    rules[2]: QualifiedRule[38,51] block[40,51]
      prelude[0]: Delim[38,39] value="."
      prelude[1]: Ident[39,40] value="c"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a {
    color: red;
  }
  .b {
    margin: 0;
  }
  .c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a{color:red}.b{margin:0}.c{color:red}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media print{.a,.c{color:red}.b{margin:0}}
```

## prints {"mode":"copy"}: code

```
@media print{.a{color:red}.b{margin:0}.c{color:red}}
```
