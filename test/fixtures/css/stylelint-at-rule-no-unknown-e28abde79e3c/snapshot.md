## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,36] colon[36,37] whitespace[37,38] ident[38,43] semicolon[43,44] whitespace[44,45] ident[45,52] colon[52,53] whitespace[53,54] url[54,73|58,72] semicolon[73,74] whitespace[74,75] ident[75,81] colon[81,82] whitespace[82,83] string[83,86|84,85] semicolon[86,87] whitespace[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: AtRule[0,89] name="counter-style" name[1,14] block[28,89]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,27] value="winners-list"
    prelude[2]: Whitespace[27,28] value=" "
    declarations[0]: Declaration[30,43] name="system" name[30,36] value[38,43]
      value: Ident[38,43] value="fixed"
    declarations[1]: Declaration[45,73] name="symbols" name[45,52] value[54,73]
      value: Url[54,73] value="gold-medal.svg" value[58,72]
    declarations[2]: Declaration[75,86] name="suffix" name[75,81] value[83,86]
      value: String[83,86] value=" " value[84,85]
```

## prints {"mode":"beautify"}: code

```
@counter-style winners-list {
  system: fixed;
  symbols: url(gold-medal.svg);
  suffix: " ";
}

```

## prints {"mode":"minify"}: code

```
@counter-style winners-list{system:fixed;symbols:url(gold-medal.svg);suffix:" "}
```

## prints {"mode":"copy"}: code

```
@counter-style winners-list { system: fixed; symbols: url(gold-medal.svg); suffix: " "; }
```
