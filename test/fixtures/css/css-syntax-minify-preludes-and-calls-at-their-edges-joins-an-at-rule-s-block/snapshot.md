## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] colon[13,14] colon[14,15] ident[15,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] colon[51,52] colon[52,53] ident[53,64] left-curly-bracket[64,65] ident[65,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,76] name="media" name[1,6] block[12,76]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,51] block[40,51]
      prelude[0]: Colon[13,14] value=":"
      prelude[1]: Colon[14,15] value=":"
      prelude[2]: Ident[15,40] value="-webkit-input-placeholder"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
    rules[1]: QualifiedRule[51,75] block[64,75]
      prelude[0]: Colon[51,52] value=":"
      prelude[1]: Colon[52,53] value=":"
      prelude[2]: Ident[53,64] value="placeholder"
      declarations: Declaration[65,74] name="color" name[65,70] value[71,74]
        value: Ident[71,74] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  ::-webkit-input-placeholder {
    color: red;
  }
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media print{::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```
