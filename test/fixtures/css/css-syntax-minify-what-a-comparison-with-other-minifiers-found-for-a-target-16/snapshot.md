## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-parenthesis[21,22] ident[22,23] colon[23,24] ident[24,25] right-parenthesis[25,26] right-parenthesis[26,27] whitespace[27,28] ident[28,30] whitespace[30,31] left-parenthesis[31,32] ident[32,50] colon[50,51] ident[51,55] right-parenthesis[55,56] whitespace[56,57] ident[57,59] whitespace[59,60] left-parenthesis[60,61] ident[61,71] colon[71,72] ident[72,76] right-parenthesis[76,77] left-curly-bracket[77,78] ident[78,79] left-curly-bracket[79,80] ident[80,81] colon[81,82] number[82,83]integer right-curly-bracket[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: AtRule[0,85] name="supports" name[1,9] block[77,85]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,20] value="and"
      value[3]: Whitespace[20,21] value=" "
      value[4]: SimpleBlock[21,26] value="("
        value[0]: Ident[22,23] value="c"
        value[1]: Colon[23,24] value=":"
        value[2]: Ident[24,25] value="d"
    prelude[2]: Whitespace[27,28] value=" "
    prelude[3]: Ident[28,30] value="or"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,56] value="("
      value[0]: Ident[32,50] value="-webkit-mask-image"
      value[1]: Colon[50,51] value=":"
      value[2]: Ident[51,55] value="none"
    prelude[6]: Whitespace[56,57] value=" "
    prelude[7]: Ident[57,59] value="or"
    prelude[8]: Whitespace[59,60] value=" "
    prelude[9]: SimpleBlock[60,77] value="("
      value[0]: Ident[61,71] value="mask-image"
      value[1]: Colon[71,72] value=":"
      value[2]: Ident[72,76] value="none"
    rules: QualifiedRule[78,84] block[79,84]
      prelude: Ident[78,79] value="a"
      declarations: Declaration[80,83] name="x" name[80,81] value[82,83]
        value: Number[82,83] value=1 integer value[82,83]
```

## prints {"mode":"beautify"}: code

```
@supports ((a: b) and (c: d)) or (-webkit-mask-image: none) or
  (mask-image: none) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:b) and (c:d)) or (-webkit-mask-image:none) or (mask-image:none){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports((a:b) and (c:d)) or (mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) and (c:d)) or (-webkit-mask-image:none) or (mask-image:none){a{x:1}}
```
