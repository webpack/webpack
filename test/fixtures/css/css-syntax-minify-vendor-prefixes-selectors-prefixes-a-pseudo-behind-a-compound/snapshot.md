## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,18] value="placeholder"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
input::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
input::-webkit-input-placeholder{color:red}input::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
input::placeholder{color:red}
```
