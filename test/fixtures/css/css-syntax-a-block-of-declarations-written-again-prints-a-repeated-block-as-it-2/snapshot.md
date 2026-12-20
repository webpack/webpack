## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,17] left-curly-bracket[17,18] ident[18,25] colon[25,26] number[26,27]integer delim[27,28] ident[28,37] semicolon[37,38] ident[38,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] whitespace[49,50] delim[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,60] colon[60,61] number[61,62]integer delim[62,63] ident[63,72] semicolon[72,73] ident[73,80] colon[80,81] number[81,82]integer right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules[0]: AtRule[0,49] name="keyframes" name[1,10] block[12,49]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,48] block[17,48]
      prelude: Ident[13,17] value="from"
      declarations[0]: Declaration[18,37] name="opacity" important name[18,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
      declarations[1]: Declaration[38,47] name="opacity" name[38,45] value[46,47]
        value: Number[46,47] value=1 integer value[46,47]
  rules[1]: QualifiedRule[50,83] block[52,83]
    prelude[0]: Delim[50,51] value="."
    prelude[1]: Ident[51,52] value="a"
    declarations[0]: Declaration[53,72] name="opacity" important name[53,60] value[61,62]
      value: Number[61,62] value=0 integer value[61,62]
    declarations[1]: Declaration[73,82] name="opacity" name[73,80] value[81,82]
      value: Number[81,82] value=1 integer value[81,82]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  from {
    opacity: 0 !important;
    opacity: 1;
  }
}
.a {
  opacity: 0 !important;
  opacity: 1;
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{opacity:0!important;opacity:1}}.a{opacity:0!important;opacity:1}
```

## prints {"mode":"copy"}: code

```
@keyframes k{from{opacity:0!important;opacity:1}}
.a{opacity:0!important;opacity:1}
```
