## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,27] value="-ms-input-placeholder"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
input:-ms-input-placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input:-ms-input-placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
input:-ms-input-placeholder{color:red}
```
