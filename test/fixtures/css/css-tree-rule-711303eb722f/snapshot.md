## tokenizes: tokens

```
ident[0,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] at-keyword[11,21|12,21] whitespace[21,22] ident[22,26] whitespace[26,27] left-parenthesis[27,28] ident[28,39] whitespace[39,40] delim[40,41] whitespace[41,42] dimension[42,46|42,44|44,46]integer right-parenthesis[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] at-keyword[50,60|51,60] whitespace[60,61] function[61,67|61,66] ident[67,79] colon[79,80] whitespace[80,81] ident[81,85] right-parenthesis[85,86] whitespace[86,87] left-curly-bracket[87,88] whitespace[88,89] ident[89,94] colon[94,95] whitespace[95,96] ident[96,101] semicolon[101,102] whitespace[102,103] right-curly-bracket[103,104] whitespace[104,105] right-curly-bracket[105,106] whitespace[106,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: QualifiedRule[0,108] block[9,108]
    prelude[0]: Ident[0,8] value="selector"
    prelude[1]: Whitespace[8,9] value=" "
    rules: AtRule[11,106] name="container" name[12,21] block[48,106]
      prelude[0]: Whitespace[21,22] value=" "
      prelude[1]: Ident[22,26] value="card"
      prelude[2]: Whitespace[26,27] value=" "
      prelude[3]: SimpleBlock[27,47] value="("
        value[0]: Ident[28,39] value="inline-size"
        value[1]: Whitespace[39,40] value=" "
        value[2]: Delim[40,41] value=">"
        value[3]: Whitespace[41,42] value=" "
        value[4]: Dimension[42,46] name="em" value=30 integer name[44,46] value[42,44]
      prelude[4]: Whitespace[47,48] value=" "
      rules: AtRule[50,104] name="container" name[51,60] block[87,104]
        prelude[0]: Whitespace[60,61] value=" "
        prelude[1]: Function[61,86] name="style" name[61,66]
          value[0]: Ident[67,79] value="--responsive"
          value[1]: Colon[79,80] value=":"
          value[2]: Whitespace[80,81] value=" "
          value[3]: Ident[81,85] value="true"
        prelude[2]: Whitespace[86,87] value=" "
        declarations: Declaration[89,101] name="color" name[89,94] value[96,101]
          value: Ident[96,101] value="green"
```

## prints {"mode":"beautify"}: code

```
selector {
  @container card (inline-size > 30em) {
    @container style(--responsive: true) {
      color: green;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
selector{@container card (inline-size>30em){@container style(--responsive: true){color:green}}}
```

## prints {"mode":"copy"}: code

```
selector { @container card (inline-size > 30em) { @container style(--responsive: true) { color: green; } } }
```
