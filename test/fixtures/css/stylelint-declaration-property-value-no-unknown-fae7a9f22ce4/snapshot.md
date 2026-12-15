## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="font-face" name[1,10] block[11,35]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,32] name="font-weight" name[13,24] value[26,32]
      value: Ident[26,32] value="bolder"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: bolder;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:bolder}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: bolder; }
```
