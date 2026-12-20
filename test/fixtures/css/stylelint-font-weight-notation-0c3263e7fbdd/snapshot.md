## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,29]integer whitespace[29,30] comment[30,37|32,35|30,32]/* number[37,40]integer semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="font-face" name[1,10] block[11,43]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,40] name="font-weight" name[13,24] value[26,40]
      value[0]: Number[26,29] value=400 integer value[26,29]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Number[37,40] value=700 integer value[37,40]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400 /*700*/700;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400 700}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400 /*700*/700; }
```
