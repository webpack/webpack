## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,31]number whitespace[31,32] number[32,37]number semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="font-face" name[1,10] block[11,40]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,37] name="font-weight" name[13,24] value[26,37]
      value[0]: Number[26,31] value=400.5 value[26,31]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Number[32,37] value=700.5 value[32,37]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400.5 700.5;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400.5 700.5}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400.5 700.5; }
```
