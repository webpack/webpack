## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,25] colon[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] ident[30,35] colon[35,36] dimension[36,39|36,37|37,39]integer right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] dimension[49,52|49,50|50,52]integer right-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] dimension[62,65|62,63|63,65]integer semicolon[65,66] ident[66,77] colon[77,78] dimension[78,83|78,81|81,83]number semicolon[83,84] ident[84,89] colon[89,90] ident[90,93] right-curly-bracket[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules: AtRule[0,95] name="media" name[1,6] block[10,95]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,40] block[13,40]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="c"
      declarations[0]: Declaration[14,29] name="margin-left" name[14,25] value[26,29]
        value: Dimension[26,29] name="em" value=1 integer name[27,29] value[26,27]
      declarations[1]: Declaration[30,39] name="width" name[30,35] value[36,39]
        value: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
    rules[1]: QualifiedRule[40,53] block[42,53]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="d"
      declarations: Declaration[43,52] name="width" name[43,48] value[49,52]
        value: Dimension[49,52] name="px" value=2 integer name[50,52] value[49,50]
    rules[2]: QualifiedRule[53,94] block[55,94]
      prelude[0]: Delim[53,54] value="."
      prelude[1]: Ident[54,55] value="c"
      declarations[0]: Declaration[56,65] name="width" name[56,61] value[62,65]
        value: Dimension[62,65] name="px" value=3 integer name[63,65] value[62,63]
      declarations[1]: Declaration[66,83] name="margin-left" name[66,77] value[78,83]
        value: Dimension[78,83] name="em" value=0.75 name[81,83] value[78,81]
      declarations[2]: Declaration[84,93] name="color" name[84,89] value[90,93]
        value: Ident[90,93] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  .c {
    margin-left: 1em;
    width: 1px;
  }
  .d {
    width: 2px;
  }
  .c {
    width: 3px;
    margin-left: 0.75em;
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{.d{width:2px}.c{color:red;width:3px;margin-left:.75em}}
```

## prints {"mode":"copy"}: code

```
@media all{.c{margin-left:1em;width:1px}.d{width:2px}.c{width:3px;margin-left:.75em;color:red}}
```
