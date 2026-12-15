## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,31]number whitespace[31,32] comment[32,41|34,39|32,34]/* number[41,46]number semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="font-face" name[1,10] block[11,49]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,46] name="font-weight" name[13,24] value[26,46]
      value[0]: Number[26,31] value=400.5 value[26,31]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Number[41,46] value=700.5 value[41,46]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400.5 /* 700 */700.5;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400.5 700.5}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400.5 /* 700 */700.5; }
```
