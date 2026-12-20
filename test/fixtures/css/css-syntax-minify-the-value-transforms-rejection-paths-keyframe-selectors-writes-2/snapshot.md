## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,25] comma[25,26] percentage[26,29|26,28]integer left-curly-bracket[29,30] ident[30,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="-webkit-keyframes" name[1,18] block[20,41]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="k"
    rules: QualifiedRule[21,40] block[29,40]
      prelude[0]: Ident[21,25] value="from"
      prelude[1]: Comma[25,26] value=","
      prelude[2]: Percentage[26,29] value=50 integer value[26,28]
      declarations: Declaration[30,39] name="opacity" name[30,37] value[38,39]
        value: Number[38,39] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes k {
  from,
  50% {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes k{0%,50%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes k{from,50%{opacity:0}}
```
