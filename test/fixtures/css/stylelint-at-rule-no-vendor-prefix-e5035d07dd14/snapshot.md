## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] percentage[13,15|13,14]integer whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="keyframes" name[1,10] block[11,29]
    prelude: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,27] block[16,27]
      prelude[0]: Percentage[13,15] value=0 integer value[13,14]
      prelude[1]: Whitespace[15,16] value=" "
      declarations: Declaration[18,24] name="top" name[18,21] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@keyframes {
  0% {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes{0%{top:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes { 0% { top: 0; } }
```
