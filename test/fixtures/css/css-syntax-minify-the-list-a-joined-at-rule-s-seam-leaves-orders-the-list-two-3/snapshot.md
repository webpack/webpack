## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,39] left-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[12,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: AtRule[27,54] name="media" name[28,33] block[39,54]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,39] value="print"
    rules: QualifiedRule[40,53] block[42,53]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="a"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .b {
    color: red;
  }
}
@media print {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a,.b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"shortenSelectors":false}}: code

```
@media print{.b,.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{.b{color:red}}@media print{.a{color:red}}
```
