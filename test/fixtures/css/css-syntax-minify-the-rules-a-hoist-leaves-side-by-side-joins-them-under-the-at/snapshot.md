## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[12,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,34] block[14,34]
      prelude: Ident[13,14] value="a"
      rules[0]: QualifiedRule[15,24] block[17,24]
        prelude[0]: Delim[15,16] value="."
        prelude[1]: Ident[16,17] value="x"
        declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
          value: Number[22,23] value=0 integer value[22,23]
      rules[1]: QualifiedRule[24,33] block[26,33]
        prelude[0]: Delim[24,25] value="."
        prelude[1]: Ident[25,26] value="y"
        declarations: Declaration[27,32] name="top" name[27,30] value[31,32]
          value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    .x {
      top: 0;
    }
    .y {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{.x,.y{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media print{a .x,a .y{top:0}}
```

## prints {"mode":"copy"}: code

```
@media print{a{.x{top:0}.y{top:0}}}
```
