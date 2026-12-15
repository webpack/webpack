## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,29]integer whitespace[29,30] ident[30,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="font-face" name[1,10] block[11,37]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,34] name="font-weight" name[13,24] value[26,34]
      value[0]: Number[26,29] value=400 integer value[26,29]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Ident[30,34] value="bold"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400 bold;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400 bold}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400 bold; }
```
