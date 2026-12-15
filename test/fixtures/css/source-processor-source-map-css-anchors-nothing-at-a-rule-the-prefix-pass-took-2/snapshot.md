## tokenizes: tokens

```
whitespace[0,1] at-keyword[1,11|2,11] whitespace[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[1,30] name="keyframes" name[2,11] block[13,30]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Ident[12,13] value="a"
    rules: QualifiedRule[14,29] block[18,29]
      prelude: Ident[14,18] value="from"
      declarations: Declaration[19,28] name="opacity" name[19,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
@keyframes a {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes a{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```

@keyframes a{from{opacity:0}}

```
