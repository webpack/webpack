## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,32|27,32] whitespace[32,33] ident[33,38] left-curly-bracket[38,39] colon[39,40] colon[40,41] ident[41,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: AtRule[26,65] name="media" name[27,32] block[38,65]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: Ident[33,38] value="print"
    rules: QualifiedRule[39,64] block[52,64]
      prelude[0]: Colon[39,40] value=":"
      prelude[1]: Colon[40,41] value=":"
      prelude[2]: Ident[41,52] value="placeholder"
      declarations: Declaration[53,63] name="color" name[53,58] value[59,63]
        value: Ident[59,63] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    color: red;
  }
}
@media print {
  ::placeholder {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{color:red}::placeholder{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media print{a{color:red}::-webkit-input-placeholder{color:blue}::placeholder{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media print{a{color:red}}@media print{::placeholder{color:blue}}
```
