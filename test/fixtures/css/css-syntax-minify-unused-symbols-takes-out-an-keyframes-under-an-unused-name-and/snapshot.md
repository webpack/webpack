## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] left-curly-bracket[15,16] ident[16,20] left-curly-bracket[20,21] ident[21,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] right-curly-bracket[31,32] at-keyword[32,42|33,42] whitespace[42,43] ident[43,47] left-curly-bracket[47,48] ident[48,52] left-curly-bracket[52,53] ident[53,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules[0]: AtRule[0,32] name="keyframes" name[1,10] block[15,32]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="gone"
    rules: QualifiedRule[16,31] block[20,31]
      prelude: Ident[16,20] value="from"
      declarations: Declaration[21,30] name="opacity" name[21,28] value[29,30]
        value: Number[29,30] value=0 integer value[29,30]
  rules[1]: AtRule[32,64] name="keyframes" name[33,42] block[47,64]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: Ident[43,47] value="stay"
    rules: QualifiedRule[48,63] block[52,63]
      prelude: Ident[48,52] value="from"
      declarations: Declaration[53,62] name="opacity" name[53,60] value[61,62]
        value: Number[61,62] value=0 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
@keyframes gone {
  from {
    opacity: 0;
  }
}
@keyframes stay {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes gone{0%{opacity:0}}@keyframes stay{0%{opacity:0}}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
@keyframes stay{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes gone{from{opacity:0}}@keyframes stay{from{opacity:0}}
```
