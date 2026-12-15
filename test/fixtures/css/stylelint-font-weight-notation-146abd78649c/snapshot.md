## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,32] whitespace[32,33] comment[33,42|35,40|33,35]/* number[42,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="font-face" name[1,10] block[11,48]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,45] name="font-weight" name[13,24] value[26,45]
      value[0]: Ident[26,32] value="normal"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Number[42,45] value=700 integer value[42,45]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: normal /* 400 */700;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:normal 700}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: normal /* 400 */700; }
```
