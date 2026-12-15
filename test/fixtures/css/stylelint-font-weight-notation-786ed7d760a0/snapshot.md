## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,31]number whitespace[31,32] comment[32,41|34,39|32,34]/* whitespace[41,42] number[42,47]number semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="font-face" name[1,10] block[11,50]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,47] name="font-weight" name[13,24] value[26,47]
      value[0]: Number[26,31] value=400.5 value[26,31]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Whitespace[41,42] value=" "
      value[3]: Number[42,47] value=700.5 value[42,47]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400.5 /* 700 */ 700.5;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400.5 700.5}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400.5 /* 700 */ 700.5; }
```
