## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer whitespace[24,25] number[25,26]integer whitespace[26,27] number[27,28]integer dimension[28,33|28,31|31,33]integer semicolon[33,34] ident[34,41] colon[41,42] number[42,43]integer semicolon[43,44] ident[44,54] colon[54,55] ident[55,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="keyframes" name[1,10] block[12,61]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,60] block[15,60]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,33] name="margin" name[16,22] value[23,33]
        value[0]: Number[23,24] value=0 integer value[23,24]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,26] value=0 integer value[25,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,28] value=0 integer value[27,28]
        value[5]: Dimension[28,33] name="px" value=-15 integer name[31,33] value[28,31]
      declarations[1]: Declaration[34,43] name="padding" name[34,41] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
      declarations[2]: Declaration[44,59] name="list-style" name[44,54] value[55,59]
        value: Ident[55,59] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{margin:0 0 0-15px;padding:0;list-style:none}}
```
