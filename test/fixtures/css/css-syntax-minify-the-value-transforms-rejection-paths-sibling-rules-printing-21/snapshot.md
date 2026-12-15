## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] comma[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,27] left-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,47] colon[47,48] number[48,49]integer right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="media" name[1,6] block[8,51]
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
    rules[1]: AtRule[19,36] name="media" name[20,25] block[27,36]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: Ident[26,27] value="y"
      rules: QualifiedRule[28,35] block[30,35]
        prelude[0]: Delim[28,29] value="."
        prelude[1]: Ident[29,30] value="i"
        declarations: Declaration[31,34] name="t" name[31,32] value[33,34]
          value: Number[33,34] value=0 integer value[33,34]
    rules[2]: QualifiedRule[36,43] block[38,43]
      prelude[0]: Delim[36,37] value="."
      prelude[1]: Ident[37,38] value="a"
      declarations: Declaration[39,42] name="c" name[39,40] value[41,42]
        value: Number[41,42] value=2 integer value[41,42]
    rules[3]: QualifiedRule[43,50] block[45,50]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="b"
      declarations: Declaration[46,49] name="c" name[46,47] value[48,49]
        value: Number[48,49] value=2 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a,
  .b {
    q: 1;
  }
  @media y {
    .i {
      t: 0;
    }
  }
  .a {
    c: 2;
  }
  .b {
    c: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{.a,.b{q:1}@media y{.i{t:0}}.a,.b{c:2}}
```

## prints {"mode":"copy"}: code

```
@media x{.a,.b{q:1}@media y{.i{t:0}}.a{c:2}.b{c:2}}
```
