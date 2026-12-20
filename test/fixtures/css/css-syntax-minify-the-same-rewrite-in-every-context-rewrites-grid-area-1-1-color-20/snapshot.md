## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] number[26,27]integer delim[27,28] number[28,29]integer semicolon[29,30] ident[30,35] colon[35,36] ident[36,39] semicolon[39,40] ident[40,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="keyframes" name[1,10] block[12,58]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,57] block[15,57]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,29] name="grid-area" name[16,25] value[26,29]
        value[0]: Number[26,27] value=1 integer value[26,27]
        value[1]: Delim[27,28] value="/"
        value[2]: Number[28,29] value=1 integer value[28,29]
      declarations[1]: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
      declarations[2]: Declaration[40,56] name="grid-row-start" name[40,54] value[55,56]
        value: Number[55,56] value=2 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{grid-area:1/1;color:red;grid-row-start:2}}
```
