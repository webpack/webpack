## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] function[30,34|30,33] ident[34,37] right-parenthesis[37,38] right-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,47] colon[47,48] function[48,52|48,51] ident[52,55] right-parenthesis[55,56] function[56,60|56,59] delim[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="media" name[1,6] block[12,62]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,39] block[14,39]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,38] name="margin" name[15,21] value[22,38]
        value[0]: Function[22,30] name="var" name[22,25]
          value: Ident[26,29] value="--g"
        value[1]: Function[30,38] name="var" name[30,33]
          value: Ident[34,37] value="--g"
    rules[1]: QualifiedRule[39,62] block[40,62]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,62] name="margin" name[41,47] value[48,62]
        value[0]: Function[48,56] name="var" name[48,51]
          value: Ident[52,55] value="--g"
        value[1]: Function[56,62] name="var" name[56,59]
          value[0]: Delim[60,61] value="-"
          value[1]: RightCurlyBracket[61,62] value="}"
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    margin: var(--g) var(--g);
  }
  a {
    margin: var(--g) var(-});
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{margin:var(--g)var(--g)}a{margin:var(--g)var(-})}}
```

## prints {"mode":"copy"}: code

```
@media print{a{margin:var(--g)var(--g)}a{margin:var(--g)var(-}
```
