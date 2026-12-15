## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,18] colon[18,19] colon[19,20] ident[20,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[29,40]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,18] value="placeholder"
    prelude[4]: Colon[18,19] value=":"
    prelude[5]: Colon[19,20] value=":"
    prelude[6]: Ident[20,29] value="selection"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
input::placeholder::selection {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input::placeholder::selection{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
input::placeholder::selection{color:red}
```

## prints {"mode":"copy"}: code

```
input::placeholder::selection{color:red}
```
