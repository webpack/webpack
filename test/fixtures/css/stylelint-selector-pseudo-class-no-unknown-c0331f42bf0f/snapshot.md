## tokenizes: tokens

```
ident[0,7] colon[7,8] function[8,12|8,11] ident[12,14] comma[14,15] whitespace[15,16] ident[16,18] comma[18,19] whitespace[19,20] ident[20,22] comma[22,23] whitespace[23,24] ident[24,26] comma[26,27] whitespace[27,28] ident[28,30] comma[30,31] whitespace[31,32] ident[32,34] right-parenthesis[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[36,39]
    prelude[0]: Ident[0,7] value="section"
    prelude[1]: Colon[7,8] value=":"
    prelude[2]: Function[8,35] name="has" name[8,11]
      value[0]: Ident[12,14] value="h1"
      value[1]: Comma[14,15] value=","
      value[2]: Whitespace[15,16] value=" "
      value[3]: Ident[16,18] value="h2"
      value[4]: Comma[18,19] value=","
      value[5]: Whitespace[19,20] value=" "
      value[6]: Ident[20,22] value="h3"
      value[7]: Comma[22,23] value=","
      value[8]: Whitespace[23,24] value=" "
      value[9]: Ident[24,26] value="h4"
      value[10]: Comma[26,27] value=","
      value[11]: Whitespace[27,28] value=" "
      value[12]: Ident[28,30] value="h5"
      value[13]: Comma[30,31] value=","
      value[14]: Whitespace[31,32] value=" "
      value[15]: Ident[32,34] value="h6"
    prelude[3]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
section:has(h1, h2, h3, h4, h5, h6) {
}

```

## prints {"mode":"copy"}: code

```
section:has(h1, h2, h3, h4, h5, h6) { }
```
