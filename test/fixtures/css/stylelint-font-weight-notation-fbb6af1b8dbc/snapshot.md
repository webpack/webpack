## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,29]integer whitespace[29,30] number[30,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="font-face" name[1,10] block[11,36]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,33] name="font-weight" name[13,24] value[26,33]
      value[0]: Number[26,29] value=400 integer value[26,29]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Number[30,33] value=700 integer value[30,33]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400 700;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400 700}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400 700; }
```
