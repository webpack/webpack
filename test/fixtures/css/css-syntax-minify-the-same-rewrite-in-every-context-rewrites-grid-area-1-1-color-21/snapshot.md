## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,26] ident[26,35] colon[35,36] number[36,37]integer delim[37,38] number[38,39]integer right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="keyframes" name[1,10] block[12,41]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,40] block[15,40]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
      declarations[1]: Declaration[26,39] name="grid-area" name[26,35] value[36,39]
        value[0]: Number[36,37] value=2 integer value[36,37]
        value[1]: Delim[37,38] value="/"
        value[2]: Number[38,39] value=1 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    color: red;
    grid-area: 2/1;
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
@keyframes k{0%{color:red;grid-area:2/1}}
```
