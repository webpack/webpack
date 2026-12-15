## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="font-face" name[1,10] block[11,32]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,29] name="font-weight" name[13,24] value[26,29]
      value: Number[26,29] value=400 integer value[26,29]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400; }
```
