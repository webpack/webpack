## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] percentage[18,20|18,19]integer whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] number[28,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="-moz-keyframes" name[1,15] block[16,34]
    prelude: Whitespace[15,16] value=" "
    rules: QualifiedRule[18,32] block[21,32]
      prelude[0]: Percentage[18,20] value=0 integer value[18,19]
      prelude[1]: Whitespace[20,21] value=" "
      declarations: Declaration[23,29] name="top" name[23,26] value[28,29]
        value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
@-moz-keyframes {
  0% {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@-moz-keyframes{0%{top:0}}
```

## prints {"mode":"copy"}: code

```
@-moz-keyframes { 0% { top: 0; } }
```
