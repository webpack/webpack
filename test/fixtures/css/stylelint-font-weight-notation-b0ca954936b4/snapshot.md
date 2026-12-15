## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] comment[26,35|28,33|26,28]/* whitespace[35,36] ident[36,42] whitespace[42,43] number[43,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="font-face" name[1,10] block[11,49]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,46] name="font-weight" name[13,24] value[36,46]
      value[0]: Ident[36,42] value="normal"
      value[1]: Whitespace[42,43] value=" "
      value[2]: Number[43,46] value=700 integer value[43,46]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: /* 400 */ normal 700;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:normal 700}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: /* 400 */ normal 700; }
```
