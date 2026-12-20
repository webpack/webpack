## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,18] comma[18,19] ident[19,27] colon[27,28] colon[28,29] ident[29,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[40,51]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,18] value="placeholder"
    prelude[4]: Comma[18,19] value=","
    prelude[5]: Ident[19,27] value="textarea"
    prelude[6]: Colon[27,28] value=":"
    prelude[7]: Colon[28,29] value=":"
    prelude[8]: Ident[29,40] value="placeholder"
    declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
      value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
input::placeholder,
textarea::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input::placeholder,textarea::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
input::-webkit-input-placeholder,textarea::-webkit-input-placeholder{color:red}input::-moz-placeholder,textarea::-moz-placeholder{color:red}input::placeholder,textarea::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
input::placeholder,textarea::placeholder{color:red}
```
