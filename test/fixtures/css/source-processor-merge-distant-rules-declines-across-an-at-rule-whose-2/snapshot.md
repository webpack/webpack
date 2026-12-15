## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,25] left-curly-bracket[25,26] at-keyword[26,32|27,32] whitespace[32,33] ident[33,39] left-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] number[49,50]integer right-curly-bracket[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,53] name="media" name[14,19] block[25,53]
    prelude[0]: Whitespace[19,20] value=" "
    prelude[1]: Ident[20,25] value="print"
    rules: AtRule[26,52] name="media" name[27,32] block[39,52]
      prelude[0]: Whitespace[32,33] value=" "
      prelude[1]: Ident[33,39] value="screen"
      rules: QualifiedRule[40,51] block[42,51]
        prelude[0]: Delim[40,41] value="."
        prelude[1]: Ident[41,42] value="x"
        declarations: Declaration[43,50] name="width" name[43,48] value[49,50]
          value: Number[49,50] value=0 integer value[49,50]
  rules[2]: QualifiedRule[53,66] block[55,66]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,55] value="c"
    declarations: Declaration[56,65] name="color" name[56,61] value[62,65]
      value: Ident[62,65] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@media print {
  @media screen {
    .x {
      width: 0;
    }
  }
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@media print{@media screen{.x{width:0}}}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}@media print{@media screen{.x{width:0}}}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@media print{@media screen{.x{width:0}}}.c{color:red}
```
