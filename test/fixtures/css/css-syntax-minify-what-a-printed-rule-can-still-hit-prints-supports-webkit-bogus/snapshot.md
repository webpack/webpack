## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,24] colon[24,25] number[25,26]integer right-parenthesis[26,27] whitespace[27,28] ident[28,30] whitespace[30,31] left-parenthesis[31,32] ident[32,37] colon[37,38] number[38,39]integer right-parenthesis[39,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] ident[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="supports" name[1,9] block[40,48]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: Ident[11,24] value="-webkit-bogus"
      value[1]: Colon[24,25] value=":"
      value[2]: Number[25,26] value=1 integer value[25,26]
    prelude[2]: Whitespace[27,28] value=" "
    prelude[3]: Ident[28,30] value="or"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,40] value="("
      value[0]: Ident[32,37] value="bogus"
      value[1]: Colon[37,38] value=":"
      value[2]: Number[38,39] value=1 integer value[38,39]
    rules: QualifiedRule[41,47] block[42,47]
      prelude: Ident[41,42] value="a"
      declarations: Declaration[43,46] name="b" name[43,44] value[45,46]
        value: Ident[45,46] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports (-webkit-bogus: 1) or (bogus: 1) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(-webkit-bogus:1) or (bogus:1){a{b:c}}
```

## prints {"environment":{"browsers":["chrome 130"]},"mode":"minify"}: code

```
@supports(-webkit-bogus:1) or (bogus:1){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports (-webkit-bogus:1) or (bogus:1){a{b:c}}
```
