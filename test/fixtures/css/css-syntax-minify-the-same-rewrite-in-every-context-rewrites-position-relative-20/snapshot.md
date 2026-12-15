## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,24] colon[24,25] ident[25,33] semicolon[33,34] ident[34,41] colon[41,42] ident[42,47] semicolon[47,48] ident[48,54] colon[54,55] ident[55,62] semicolon[62,63] ident[63,74] colon[74,75] number[75,76]integer right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: AtRule[0,78] name="keyframes" name[1,10] block[12,78]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,77] block[15,77]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,33] name="position" name[16,24] value[25,33]
        value: Ident[25,33] value="relative"
      declarations[1]: Declaration[34,47] name="display" name[34,41] value[42,47]
        value: Ident[42,47] value="block"
      declarations[2]: Declaration[48,62] name="cursor" name[48,54] value[55,62]
        value: Ident[55,62] value="pointer"
      declarations[3]: Declaration[63,76] name="line-height" name[63,74] value[75,76]
        value: Number[75,76] value=0 integer value[75,76]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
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
@keyframes k{0%{position:relative;display:block;cursor:pointer;line-height:0}}
```
