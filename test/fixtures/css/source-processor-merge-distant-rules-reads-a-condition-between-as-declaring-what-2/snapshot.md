## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] hash[35,39|36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,41] name="media" name[14,19] block[25,41]
    prelude[0]: Whitespace[19,20] value=" "
    prelude[1]: Ident[20,25] value="print"
    rules: QualifiedRule[26,40] block[28,40]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="x"
      declarations: Declaration[29,39] name="color" name[29,34] value[35,39]
        value: Hash[35,39] value="00f" name[36,39]
  rules[2]: QualifiedRule[41,54] block[43,54]
    prelude[0]: Delim[41,42] value="."
    prelude[1]: Ident[42,43] value="c"
    declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
      value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@media print {
  .x {
    color: #00f;
  }
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@media print{.x{color:#00f}}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}@media print{.x{color:#00f}}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@media print{.x{color:#00f}}.c{color:red}
```
