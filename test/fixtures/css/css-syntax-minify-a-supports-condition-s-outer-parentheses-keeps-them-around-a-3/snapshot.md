## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,19] colon[19,20] ident[20,24] right-parenthesis[24,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] delim[29,30] ident[30,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,41] value="("
      value[0]: SimpleBlock[11,25] value="("
        value[0]: Ident[12,19] value="display"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,24] value="grid"
      value[1]: SimpleBlock[25,41] value="{"
        value[0]: Delim[26,27] value="."
        value[1]: Ident[27,28] value="p"
        value[2]: SimpleBlock[28,41] value="{"
          value[0]: Delim[29,30] value="."
          value[1]: Ident[30,37] value="lang-ko"
          value[2]: Whitespace[37,38] value=" "
          value[3]: SimpleBlock[38,40] value="{"
```

## prints {"mode":"beautify"}: code

```
@supports ((display: grid){.p{.lang-ko {}}});

```

## prints {"mode":"minify"}: code

```
@supports((display:grid){.p{.lang-ko{}}});
```

## prints {"mode":"copy"}: code

```
@supports ((display:grid){.p{.lang-ko {}}
```
