## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] at-keyword[27,37|28,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,51] colon[51,52] whitespace[52,53] number[53,56]integer whitespace[56,57] number[57,60]integer semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="font-weight" name[4,15] value[17,23]
      value: Ident[17,23] value="bolder"
  rules[1]: AtRule[27,63] name="font-face" name[28,37] block[38,63]
    prelude: Whitespace[37,38] value=" "
    declarations: Declaration[40,60] name="font-weight" name[40,51] value[53,60]
      value[0]: Number[53,56] value=100 integer value[53,56]
      value[1]: Whitespace[56,57] value=" "
      value[2]: Number[57,60] value=200 integer value[57,60]
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight: bolder;
}
@font-face {
  font-weight: 100 200;
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:bolder}@font-face{font-weight:100 200}
```

## prints {"mode":"copy"}: code

```
a { font-weight: bolder; }
@font-face { font-weight: 100 200; }
```
