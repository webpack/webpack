## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,31]number whitespace[31,32] number[32,35]integer semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="font-face" name[1,10] block[11,38]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,35] name="font-weight" name[13,24] value[26,35]
      value[0]: Number[26,31] value=100.5 value[26,31]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Number[32,35] value=400 integer value[32,35]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 100.5 400;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:100.5 400}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 100.5 400; }
```
