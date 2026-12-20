## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,32] whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="font-face" name[1,10] block[11,40]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,37] name="font-weight" name[13,24] value[26,37]
      value[0]: Ident[26,32] value="normal"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Ident[33,37] value="bold"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: normal bold;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:normal bold}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: normal bold; }
```
