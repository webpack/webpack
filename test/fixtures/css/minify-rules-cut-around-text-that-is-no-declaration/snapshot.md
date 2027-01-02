## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] ident[38,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] at-keyword[46,52|47,52] whitespace[52,53] ident[53,54] whitespace[54,55] left-curly-bracket[55,56] whitespace[56,57] ident[57,60] colon[60,61] whitespace[61,62] number[62,63]integer semicolon[63,64] whitespace[64,65] delim[65,66] ident[66,67] whitespace[67,68] left-curly-bracket[68,69] right-curly-bracket[69,70] whitespace[70,71] right-curly-bracket[71,72] whitespace[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[0,45] block[3,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    prelude[2]: Whitespace[2,3] value=" "
    rules[0]: QualifiedRule[5,26] block[7,26]
      prelude[0]: Ident[5,6] value="a"
      prelude[1]: Whitespace[6,7] value=" "
      declarations: Declaration[9,19] name="color" name[9,14] value[16,19]
        value: Ident[16,19] value="red"
    rules[1]: QualifiedRule[27,43] block[29,43]
      prelude[0]: Ident[27,28] value="a"
      prelude[1]: Whitespace[28,29] value=" "
      declarations: Declaration[31,42] name="color" name[31,36] value[38,41]
        value: Ident[38,41] value="red"
  rules[1]: AtRule[46,72] name="layer" name[47,52] block[55,72]
    prelude[0]: Whitespace[52,53] value=" "
    prelude[1]: Ident[53,54] value="n"
    prelude[2]: Whitespace[54,55] value=" "
    declarations: Declaration[57,63] name="top" name[57,60] value[62,63]
      value: Number[62,63] value=0 integer value[62,63]
    rules: QualifiedRule[65,70] block[68,70]
      prelude[0]: Delim[65,66] value="."
      prelude[1]: Ident[66,67] value="w"
      prelude[2]: Whitespace[67,68] value=" "
```

## parses: errors

```
warning[25,26]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.p {
  a {
    color: red;
    top;
  }
  a {
    color: red;
  }
}
@layer n {
  top: 0;
  .w {
  }
}

```

## prints {"mode":"minify"}: code

```
.p{a{top;color:red}}@layer n{}
```

## prints {"mode":"copy"}: code

```
.p { a { color: red; top } a { color: red } }
@layer n { top: 0; .w {} }

```
