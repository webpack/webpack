## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,21] colon[21,22] whitespace[22,23] dimension[23,28|23,26|26,28]integer semicolon[28,29] whitespace[29,30] ident[30,39] colon[39,40] whitespace[40,41] dimension[41,46|41,44|44,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="viewport" name[1,9] block[10,49]
    prelude: Whitespace[9,10] value=" "
    declarations[0]: Declaration[12,28] name="min-width" name[12,21] value[23,28]
      value: Dimension[23,28] name="px" value=640 integer name[26,28] value[23,26]
    declarations[1]: Declaration[30,46] name="max-width" name[30,39] value[41,46]
      value: Dimension[41,46] name="px" value=800 integer name[44,46] value[41,44]
```

## prints {"mode":"beautify"}: code

```
@viewport {
  min-width: 640px;
  max-width: 800px;
}

```

## prints {"mode":"minify"}: code

```
@viewport{min-width:640px;max-width:800px}
```

## prints {"mode":"copy"}: code

```
@viewport { min-width: 640px; max-width: 800px; }
```
