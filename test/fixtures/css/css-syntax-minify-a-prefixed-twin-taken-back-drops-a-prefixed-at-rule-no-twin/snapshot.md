## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] right-curly-bracket[30,31] at-keyword[31,41|32,41] whitespace[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,48] left-curly-bracket[48,49] ident[49,50] colon[50,51] number[51,52]integer right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[0,31] name="-webkit-keyframes" name[1,18] block[20,31]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="b"
    rules: QualifiedRule[21,30] block[25,30]
      prelude: Ident[21,25] value="from"
      declarations: Declaration[26,29] name="x" name[26,27] value[28,29]
        value: Number[28,29] value=1 integer value[28,29]
  rules[1]: AtRule[31,54] name="keyframes" name[32,41] block[43,54]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Ident[42,43] value="a"
    rules: QualifiedRule[44,53] block[48,53]
      prelude: Ident[44,48] value="from"
      declarations: Declaration[49,52] name="x" name[49,50] value[51,52]
        value: Number[51,52] value=1 integer value[51,52]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes b {
  from {
    x: 1;
  }
}
@keyframes a {
  from {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes b{0%{x:1}}@keyframes a{0%{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@-webkit-keyframes b{0%{x:1}}@keyframes a{0%{x:1}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes b{from{x:1}}@keyframes a{from{x:1}}
```
