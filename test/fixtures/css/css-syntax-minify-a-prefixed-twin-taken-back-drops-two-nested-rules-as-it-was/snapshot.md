## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] colon[3,4] colon[4,5] ident[5,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] colon[26,27] colon[27,28] ident[28,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] number[45,46]integer right-curly-bracket[46,47] colon[47,48] colon[48,49] ident[49,60] left-curly-bracket[60,61] ident[61,62] colon[62,63] number[63,64]integer right-curly-bracket[64,65] colon[65,66] colon[66,67] ident[67,76] left-curly-bracket[76,77] ident[77,78] colon[78,79] number[79,80]integer right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,82] block[2,82]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,26] block[21,26]
      prelude[0]: Colon[3,4] value=":"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,21] value="-moz-placeholder"
      declarations: Declaration[22,25] name="x" name[22,23] value[24,25]
        value: Number[24,25] value=1 integer value[24,25]
    rules[1]: QualifiedRule[26,47] block[42,47]
      prelude[0]: Colon[26,27] value=":"
      prelude[1]: Colon[27,28] value=":"
      prelude[2]: Ident[28,42] value="-moz-selection"
      declarations: Declaration[43,46] name="y" name[43,44] value[45,46]
        value: Number[45,46] value=1 integer value[45,46]
    rules[2]: QualifiedRule[47,65] block[60,65]
      prelude[0]: Colon[47,48] value=":"
      prelude[1]: Colon[48,49] value=":"
      prelude[2]: Ident[49,60] value="placeholder"
      declarations: Declaration[61,64] name="x" name[61,62] value[63,64]
        value: Number[63,64] value=1 integer value[63,64]
    rules[3]: QualifiedRule[65,81] block[76,81]
      prelude[0]: Colon[65,66] value=":"
      prelude[1]: Colon[66,67] value=":"
      prelude[2]: Ident[67,76] value="selection"
      declarations: Declaration[77,80] name="y" name[77,78] value[79,80]
        value: Number[79,80] value=1 integer value[79,80]
```

## prints {"mode":"beautify"}: code

```
.p {
  ::-moz-placeholder {
    x: 1;
  }
  ::-moz-selection {
    y: 1;
  }
  ::placeholder {
    x: 1;
  }
  ::selection {
    y: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{::-moz-placeholder{x:1}::-moz-selection{y:1}::placeholder{x:1}::selection{y:1}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
.p{::placeholder{x:1}::selection{y:1}}
```

## prints {"mode":"copy"}: code

```
.p{::-moz-placeholder{x:1}::-moz-selection{y:1}::placeholder{x:1}::selection{y:1}}
```
