## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,25] left-curly-bracket[25,26] ident[26,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] at-keyword[38,48|39,48] whitespace[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,55] left-curly-bracket[55,56] ident[56,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] whitespace[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,37] name="-webkit-keyframes" name[1,18] block[20,37]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="a"
    rules: QualifiedRule[21,36] block[25,36]
      prelude: Ident[21,25] value="from"
      declarations: Declaration[26,35] name="opacity" name[26,33] value[34,35]
        value: Number[34,35] value=0 integer value[34,35]
  rules[1]: AtRule[38,67] name="keyframes" name[39,48] block[50,67]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: Ident[49,50] value="a"
    rules: QualifiedRule[51,66] block[55,66]
      prelude: Ident[51,55] value="from"
      declarations: Declaration[56,65] name="opacity" name[56,63] value[64,65]
        value: Number[64,65] value=0 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes a {
  from {
    opacity: 0;
  }
}
@keyframes a {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes a{0%{opacity:0}}@keyframes a{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes a{from{opacity:0}}
@keyframes a{from{opacity:0}}

```
