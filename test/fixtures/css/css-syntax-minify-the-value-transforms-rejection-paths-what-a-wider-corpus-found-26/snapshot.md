## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] number[11,21]number semicolon[21,22] ident[22,26] colon[26,27] number[27,28]integer whitespace[28,29] number[29,30]integer whitespace[30,31] percentage[31,42|31,41]number right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,21] name="opacity" name[3,10] value[11,21]
      value: Number[11,21] value=0.166666667 value[11,21]
    declarations[1]: Declaration[22,42] name="flex" name[22,26] value[27,42]
      value[0]: Number[27,28] value=0 integer value[27,28]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Number[29,30] value=0 integer value[29,30]
      value[3]: Whitespace[30,31] value=" "
      value[4]: Percentage[31,42] value=16.6666667 value[31,41]
```

## prints {"mode":"beautify"}: code

```
.a {
  opacity: 0.166666667;
  flex: 0 0 16.6666667%;
}

```

## prints {"mode":"minify"}: code

```
.a{opacity:.166666667;flex:0 0 16.6666667%}
```

## prints {"mode":"copy"}: code

```
.a{opacity:.166666667;flex:0 0 16.6666667%}
```
