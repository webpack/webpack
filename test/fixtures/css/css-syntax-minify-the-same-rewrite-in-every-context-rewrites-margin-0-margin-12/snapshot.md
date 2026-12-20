## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer semicolon[24,25] ident[25,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,60] colon[60,61] dimension[61,64|61,62|62,64]integer right-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="keyframes" name[1,10] block[12,66]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,65] block[15,65]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,24] name="margin" name[16,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
      declarations[1]: Declaration[25,48] name="margin-inline-start" name[25,44] value[45,48]
        value: Dimension[45,48] name="px" value=2 integer name[46,48] value[45,46]
      declarations[2]: Declaration[49,64] name="margin-left" name[49,60] value[61,64]
        value: Dimension[61,64] name="px" value=3 integer name[62,64] value[61,62]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{margin:0;margin-inline-start:2px;margin-left:3px}}
```
