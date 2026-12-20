## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,32] whitespace[32,33] number[33,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="font-face" name[1,10] block[11,39]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,36] name="font-weight" name[13,24] value[26,36]
      value[0]: Ident[26,32] value="normal"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Number[33,36] value=700 integer value[33,36]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: normal 700;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:normal 700}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: normal 700; }
```
