## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,28] whitespace[28,29] delim[29,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] function[41,47|41,46] ident[47,59] colon[59,60] whitespace[60,61] ident[61,65] right-parenthesis[65,66] whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="container" name[1,10] block[67,69]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,36] value="("
      value[0]: Ident[17,28] value="inline-size"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Delim[29,30] value=">"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Dimension[31,35] name="em" value=30 integer name[33,35] value[31,33]
    prelude[4]: Whitespace[36,37] value=" "
    prelude[5]: Ident[37,40] value="and"
    prelude[6]: Whitespace[40,41] value=" "
    prelude[7]: Function[41,66] name="style" name[41,46]
      value[0]: Ident[47,59] value="--responsive"
      value[1]: Colon[59,60] value=":"
      value[2]: Whitespace[60,61] value=" "
      value[3]: Ident[61,65] value="true"
    prelude[8]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
@container card (inline-size > 30em) and style(--responsive: true) {
}

```

## prints {"mode":"copy"}: code

```
@container card (inline-size > 30em) and style(--responsive: true) {}
```
