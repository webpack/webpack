## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] colon[38,39] colon[39,40] ident[40,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] colon[67,68] colon[68,69] ident[69,80] left-curly-bracket[80,81] ident[81,86] colon[86,87] ident[87,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules[0]: QualifiedRule[0,38] block[27,38]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,27] value="-webkit-input-placeholder"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
  rules[1]: QualifiedRule[38,67] block[56,67]
    prelude[0]: Colon[38,39] value=":"
    prelude[1]: Colon[39,40] value=":"
    prelude[2]: Ident[40,56] value="-moz-placeholder"
    declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
      value: Ident[63,66] value="red"
  rules[2]: QualifiedRule[67,91] block[80,91]
    prelude[0]: Colon[67,68] value=":"
    prelude[1]: Colon[68,69] value=":"
    prelude[2]: Ident[69,80] value="placeholder"
    declarations: Declaration[81,90] name="color" name[81,86] value[87,90]
      value: Ident[87,90] value="red"
```

## prints {"mode":"beautify"}: code

```
::-webkit-input-placeholder {
  color: red;
}
::-moz-placeholder {
  color: red;
}
::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::-webkit-input-placeholder{color:red}::-moz-placeholder{color:red}::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
::-webkit-input-placeholder{color:red}::-moz-placeholder{color:red}::placeholder{color:red}
```
