## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] colon[38,39] colon[39,40] ident[40,51] left-curly-bracket[51,52] ident[52,57] colon[57,58] ident[58,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: QualifiedRule[0,38] block[27,38]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,27] value="-webkit-input-placeholder"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
  rules[1]: QualifiedRule[38,62] block[51,62]
    prelude[0]: Colon[38,39] value=":"
    prelude[1]: Colon[39,40] value=":"
    prelude[2]: Ident[40,51] value="placeholder"
    declarations: Declaration[52,61] name="color" name[52,57] value[58,61]
      value: Ident[58,61] value="red"
```

## prints {"mode":"beautify"}: code

```
::-webkit-input-placeholder {
  color: red;
}
::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::-webkit-input-placeholder{color:red}::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
::-webkit-input-placeholder{color:red}::placeholder{color:red}
```
