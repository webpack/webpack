## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,39] left-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] at-keyword[54,60|55,60] whitespace[60,61] ident[61,66] left-curly-bracket[66,67] delim[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,75] colon[75,76] ident[76,79] right-curly-bracket[79,80] right-curly-bracket[80,81] at-keyword[81,87|82,87] whitespace[87,88] ident[88,93] left-curly-bracket[93,94] delim[94,95] ident[95,96] left-curly-bracket[96,97] ident[97,102] colon[102,103] ident[103,106] right-curly-bracket[106,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[12,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="d"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: AtRule[27,54] name="media" name[28,33] block[39,54]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,39] value="print"
    rules: QualifiedRule[40,53] block[42,53]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="c"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
  rules[2]: AtRule[54,81] name="media" name[55,60] block[66,81]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Ident[61,66] value="print"
    rules: QualifiedRule[67,80] block[69,80]
      prelude[0]: Delim[67,68] value="."
      prelude[1]: Ident[68,69] value="b"
      declarations: Declaration[70,79] name="color" name[70,75] value[76,79]
        value: Ident[76,79] value="red"
  rules[3]: AtRule[81,108] name="media" name[82,87] block[93,108]
    prelude[0]: Whitespace[87,88] value=" "
    prelude[1]: Ident[88,93] value="print"
    rules: QualifiedRule[94,107] block[96,107]
      prelude[0]: Delim[94,95] value="."
      prelude[1]: Ident[95,96] value="a"
      declarations: Declaration[97,106] name="color" name[97,102] value[103,106]
        value: Ident[103,106] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .d {
    color: red;
  }
}
@media print {
  .c {
    color: red;
  }
}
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
@media print{.a,.b,.c,.d{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{.d{color:red}}@media print{.c{color:red}}@media print{.b{color:red}}@media print{.a{color:red}}
```
