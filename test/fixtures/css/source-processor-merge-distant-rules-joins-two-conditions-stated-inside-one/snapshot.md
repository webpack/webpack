## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,34] left-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,44] colon[44,45] number[45,46]integer right-curly-bracket[46,47] right-curly-bracket[47,48] delim[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] ident[57,61] right-curly-bracket[61,62] at-keyword[62,68|63,68] whitespace[68,69] ident[69,74] left-curly-bracket[74,75] delim[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,85] colon[85,86] number[86,87]integer right-curly-bracket[87,88] right-curly-bracket[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: AtRule[0,90] name="layer" name[1,6] block[8,90]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="w"
    rules[0]: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
    rules[1]: AtRule[22,48] name="media" name[23,28] block[34,48]
      prelude[0]: Whitespace[28,29] value=" "
      prelude[1]: Ident[29,34] value="print"
      rules: QualifiedRule[35,47] block[37,47]
        prelude[0]: Delim[35,36] value="."
        prelude[1]: Ident[36,37] value="b"
        declarations: Declaration[38,46] name="margin" name[38,44] value[45,46]
          value: Number[45,46] value=0 integer value[45,46]
    rules[2]: QualifiedRule[48,62] block[50,62]
      prelude[0]: Delim[48,49] value="."
      prelude[1]: Ident[49,50] value="c"
      declarations: Declaration[51,61] name="color" name[51,56] value[57,61]
        value: Ident[57,61] value="blue"
    rules[3]: AtRule[62,89] name="media" name[63,68] block[74,89]
      prelude[0]: Whitespace[68,69] value=" "
      prelude[1]: Ident[69,74] value="print"
      rules: QualifiedRule[75,88] block[77,88]
        prelude[0]: Delim[75,76] value="."
        prelude[1]: Ident[76,77] value="d"
        declarations: Declaration[78,87] name="padding" name[78,85] value[86,87]
          value: Number[86,87] value=0 integer value[86,87]
```

## prints {"mode":"beautify"}: code

```
@layer w {
  .a {
    color: red;
  }
  @media print {
    .b {
      margin: 0;
    }
  }
  .c {
    color: blue;
  }
  @media print {
    .d {
      padding: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer w{.a{color:red}@media print{.b{margin:0}}.c{color:blue}@media print{.d{padding:0}}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@layer w{.a{color:red}@media print{.b{margin:0}.d{padding:0}}.c{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer w{.a{color:red}@media print{.b{margin:0}}.c{color:blue}@media print{.d{padding:0}}}
```
