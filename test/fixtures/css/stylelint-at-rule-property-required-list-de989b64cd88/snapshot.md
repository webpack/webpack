## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] ident[33,44] colon[44,45] whitespace[45,46] string[46,52|47,51] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="font-face" name[1,10] block[11,55]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,31] name="font-display" name[13,25] value[27,31]
      value: Ident[27,31] value="auto"
    declarations[1]: Declaration[33,52] name="font-family" name[33,44] value[46,52]
      value: String[46,52] value="Arvo" value[47,51]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-display: auto;
  font-family: "Arvo";
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-display:auto;font-family:Arvo}
```

## prints {"mode":"copy"}: code

```
@font-face { font-display: auto; font-family: 'Arvo'; }
```
