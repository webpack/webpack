## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] comma[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[8,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,19] block[14,19]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      prelude[2]: Comma[11,12] value=","
      prelude[3]: Delim[12,13] value="."
      prelude[4]: Ident[13,14] value="b"
      declarations: Declaration[15,18] name="q" name[15,16] value[17,18]
        value: Number[17,18] value=1 integer value[17,18]
    rules[1]: QualifiedRule[19,26] block[21,26]
      prelude[0]: Delim[19,20] value="."
      prelude[1]: Ident[20,21] value="b"
      declarations: Declaration[22,25] name="c" name[22,23] value[24,25]
        value: Number[24,25] value=2 integer value[24,25]
    rules[2]: QualifiedRule[26,33] block[28,33]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="a"
      declarations: Declaration[29,32] name="c" name[29,30] value[31,32]
        value: Number[31,32] value=2 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a,
  .b {
    q: 1;
  }
  .b {
    c: 2;
  }
  .a {
    c: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{.a,.b{q:1;c:2}}
```

## prints {"mode":"copy"}: code

```
@media x{.a,.b{q:1}.b{c:2}.a{c:2}}
```
