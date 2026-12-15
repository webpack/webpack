## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,29] left-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: AtRule[0,19] name="media" name[1,6] block[10,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules: QualifiedRule[11,18] block[13,18]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="x"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Number[16,17] value=1 integer value[16,17]
  rules[1]: AtRule[19,38] name="media" name[20,25] block[29,38]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Ident[26,29] value="all"
    rules: QualifiedRule[30,37] block[32,37]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,32] value="x"
      declarations: Declaration[33,36] name="c" name[33,34] value[35,36]
        value: Number[35,36] value=1 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
@media all {
  .x {
    c: 1;
  }
}
@media all {
  .x {
    c: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{.x{c:1}}
```

## prints {"mode":"copy"}: code

```
@media all{.x{c:1}}@media all{.x{c:1}}
```
