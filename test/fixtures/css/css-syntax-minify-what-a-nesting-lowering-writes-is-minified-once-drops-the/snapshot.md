## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,14] colon[14,15] ident[15,20] right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,27] colon[27,28] dimension[28,31|28,29|29,31]integer right-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,38] colon[38,39] number[39,40]integer semicolon[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,55] right-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,67] right-curly-bracket[67,68] delim[68,69] ident[69,70] left-curly-bracket[70,71] delim[71,72] ident[72,73] left-curly-bracket[73,74] ident[74,79] colon[79,80] ident[80,85] right-curly-bracket[85,86] ident[86,89] colon[89,90] number[90,91]integer semicolon[91,92] ident[92,97] colon[97,98] ident[98,103] right-curly-bracket[103,104] end=104
```

## parses: tree

```
Stylesheet[0,104]
  rules[0]: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="y"
    declarations[0]: Declaration[3,8] name="--c" name[3,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,20] name="color" name[9,14] value[15,20]
      value: Ident[15,20] value="olive"
  rules[1]: QualifiedRule[21,32] block[23,32]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="z"
    declarations: Declaration[24,31] name="top" name[24,27] value[28,31]
      value: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
  rules[2]: QualifiedRule[32,68] block[34,68]
    prelude[0]: Delim[32,33] value="."
    prelude[1]: Ident[33,34] value="y"
    declarations[0]: Declaration[35,40] name="--c" name[35,38] value[39,40]
      value: Number[39,40] value=1 integer value[39,40]
    declarations[1]: Declaration[56,67] name="color" name[56,61] value[62,67]
      value: Ident[62,67] value="olive"
    rules: QualifiedRule[41,56] block[43,56]
      prelude[0]: Delim[41,42] value="."
      prelude[1]: Ident[42,43] value="y"
      declarations: Declaration[44,55] name="color" name[44,49] value[50,55]
        value: Ident[50,55] value="olive"
  rules[3]: QualifiedRule[68,104] block[70,104]
    prelude[0]: Delim[68,69] value="."
    prelude[1]: Ident[69,70] value="y"
    rules: QualifiedRule[71,86] block[73,86]
      prelude[0]: Delim[71,72] value="."
      prelude[1]: Ident[72,73] value="y"
      declarations: Declaration[74,85] name="color" name[74,79] value[80,85]
        value: Ident[80,85] value="olive"
    declarations[0]: Declaration[86,91] name="--c" name[86,89] value[90,91]
      value: Number[90,91] value=1 integer value[90,91]
    declarations[1]: Declaration[92,103] name="color" name[92,97] value[98,103]
      value: Ident[98,103] value="olive"
```

## prints {"mode":"beautify"}: code

```
.y {
  --c: 1;
  color: olive;
}
.z {
  top: 1px;
}
.y {
  --c: 1;
  .y {
    color: olive;
  }
  color: olive;
}
.y {
  .y {
    color: olive;
  }
  --c: 1;
  color: olive;
}

```

## prints {"mode":"minify"}: code

```
.z{top:1px}.y{.y{color:olive}--c:1;color:olive}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.z{top:1px}.y,.y .y{color:olive}.y{--c:1;color:olive}
```

## prints {"mode":"copy"}: code

```
.y{--c:1;color:olive}.z{top:1px}.y{--c:1;.y{color:olive}color:olive}.y{.y{color:olive}--c:1;color:olive}
```
