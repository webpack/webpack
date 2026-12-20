## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,27] colon[27,28] ident[28,32] whitespace[32,33] number[33,34]integer delim[34,35] number[35,36]integer semicolon[36,37] ident[37,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="keyframes" name[1,10] block[12,58]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,57] block[15,57]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,36] name="grid-column" name[16,27] value[28,36]
        value[0]: Ident[28,32] value="span"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Number[33,34] value=2 integer value[33,34]
        value[3]: Delim[34,35] value="/"
        value[4]: Number[35,36] value=3 integer value[35,36]
      declarations[1]: Declaration[37,56] name="grid-column-start" name[37,54] value[55,56]
        value: Number[55,56] value=1 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    grid-column: span 2/3;
    grid-column-start: 1;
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
@keyframes k{0%{grid-column:span 2/3;grid-column-start:1}}
```
