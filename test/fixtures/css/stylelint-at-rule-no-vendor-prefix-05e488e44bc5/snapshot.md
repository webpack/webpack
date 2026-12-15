## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] percentage[21,23|21,22]integer whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,29] colon[29,30] whitespace[30,31] number[31,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="-WEBKIT-KEYFRAMES" name[1,18] block[19,37]
    prelude: Whitespace[18,19] value=" "
    rules: QualifiedRule[21,35] block[24,35]
      prelude[0]: Percentage[21,23] value=0 integer value[21,22]
      prelude[1]: Whitespace[23,24] value=" "
      declarations: Declaration[26,32] name="top" name[26,29] value[31,32]
        value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes {
  0% {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes{0%{top:0}}
```

## prints {"mode":"copy"}: code

```
@-WEBKIT-KEYFRAMES { 0% { top: 0; } }
```
