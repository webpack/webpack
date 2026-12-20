## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,32] comma[32,33] ident[33,41] colon[41,42] colon[42,43] ident[43,59] left-curly-bracket[59,60] ident[60,65] colon[65,66] ident[66,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[59,70]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,32] value="-webkit-input-placeholder"
    prelude[4]: Comma[32,33] value=","
    prelude[5]: Ident[33,41] value="textarea"
    prelude[6]: Colon[41,42] value=":"
    prelude[7]: Colon[42,43] value=":"
    prelude[8]: Ident[43,59] value="-moz-placeholder"
    declarations: Declaration[60,69] name="color" name[60,65] value[66,69]
      value: Ident[66,69] value="red"
```

## prints {"mode":"beautify"}: code

```
input::-webkit-input-placeholder,
textarea::-moz-placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input::-webkit-input-placeholder,textarea::-moz-placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
input::-webkit-input-placeholder,textarea::-moz-placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
input::-webkit-input-placeholder,textarea::-moz-placeholder{color:red}
```
