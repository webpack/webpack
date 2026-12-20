## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,27] semicolon[27,28] ident[28,33] colon[33,34] ident[34,37] delim[37,38] ident[38,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="keyframes" name[1,10] block[12,49]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,48] block[15,48]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,27] name="color" name[16,21] value[22,27]
        value: Ident[22,27] value="green"
      declarations[1]: Declaration[28,47] name="color" important name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    color: green;
    color: red !important;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:green;color:red!important}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{color:green;color:red!important}}
```
