## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] delim[19,20] ident[20,29] right-curly-bracket[29,30] right-curly-bracket[30,31] at-keyword[31,37|32,37] left-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,51] delim[51,52] ident[52,61] right-curly-bracket[61,62] right-curly-bracket[62,63] at-keyword[63,69|64,69] left-curly-bracket[69,70] delim[70,71] ident[71,72] left-curly-bracket[72,73] ident[73,78] colon[78,79] ident[79,82] delim[82,83] ident[83,92] right-curly-bracket[92,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules[0]: AtRule[0,31] name="layer" name[1,6] block[6,31]
    rules: QualifiedRule[7,30] block[9,30]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,9] value="a"
      declarations: Declaration[10,29] name="color" important name[10,15] value[16,19]
        value: Ident[16,19] value="red"
  rules[1]: AtRule[31,63] name="layer" name[32,37] block[37,63]
    rules: QualifiedRule[38,62] block[40,62]
      prelude[0]: Delim[38,39] value="."
      prelude[1]: Ident[39,40] value="a"
      declarations: Declaration[41,61] name="color" important name[41,46] value[47,51]
        value: Ident[47,51] value="blue"
  rules[2]: AtRule[63,94] name="layer" name[64,69] block[69,94]
    rules: QualifiedRule[70,93] block[72,93]
      prelude[0]: Delim[70,71] value="."
      prelude[1]: Ident[71,72] value="a"
      declarations: Declaration[73,92] name="color" important name[73,78] value[79,82]
        value: Ident[79,82] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  .a {
    color: red !important;
  }
}
@layer {
  .a {
    color: blue !important;
  }
}
@layer {
  .a {
    color: red !important;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{.a{color:red!important}}@layer{.a{color:blue!important}}@layer{.a{color:red!important}}
```

## prints {"mode":"copy"}: code

```
@layer{.a{color:red!important}}@layer{.a{color:blue!important}}@layer{.a{color:red!important}}
```
