## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,27] colon[27,28] number[28,29]integer delim[29,30] number[30,31]integer right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="keyframes" name[1,10] block[12,33]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,32] block[15,32]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,31] name="grid-column" name[16,27] value[28,31]
        value[0]: Number[28,29] value=1 integer value[28,29]
        value[1]: Delim[29,30] value="/"
        value[2]: Number[30,31] value=3 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    grid-column: 1/3;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{grid-column:1/3}}
```
