## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,22] colon[22,23] ident[23,30] semicolon[30,31] ident[31,42] colon[42,43] number[43,44]integer semicolon[44,45] ident[45,52] colon[52,53] ident[53,58] semicolon[58,59] ident[59,67] colon[67,68] ident[68,76] right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: AtRule[0,78] name="keyframes" name[1,10] block[12,78]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,77] block[15,77]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,30] name="cursor" name[16,22] value[23,30]
        value: Ident[23,30] value="pointer"
      declarations[1]: Declaration[31,44] name="line-height" name[31,42] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
      declarations[2]: Declaration[45,58] name="display" name[45,52] value[53,58]
        value: Ident[53,58] value="block"
      declarations[3]: Declaration[59,76] name="position" name[59,67] value[68,76]
        value: Ident[68,76] value="relative"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{cursor:pointer;line-height:0;display:block;position:relative}}
```
