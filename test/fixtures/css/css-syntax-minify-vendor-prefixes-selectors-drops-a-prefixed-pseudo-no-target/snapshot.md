## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] colon[24,25] colon[25,26] ident[26,51] left-curly-bracket[51,52] ident[52,57] colon[57,58] ident[58,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,13] value="placeholder"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
  rules[1]: QualifiedRule[24,62] block[51,62]
    prelude[0]: Colon[24,25] value=":"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Ident[26,51] value="-webkit-input-placeholder"
    declarations: Declaration[52,61] name="color" name[52,57] value[58,61]
      value: Ident[58,61] value="red"
```

## prints {"mode":"beautify"}: code

```
::placeholder {
  color: red;
}
::-webkit-input-placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::placeholder{color:red}::-webkit-input-placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
::placeholder{color:red}::-webkit-input-placeholder{color:red}
```
