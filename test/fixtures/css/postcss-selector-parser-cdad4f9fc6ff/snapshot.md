## tokenizes: tokens

```
ident[0,6] colon[6,7] function[7,11|7,10] left-square-bracket[11,12] ident[12,20] right-square-bracket[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Ident[0,6] value="button"
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Function[7,22] name="not" name[7,10]
      value: SimpleBlock[11,21] value="["
        value: Ident[12,20] value="disabled"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
button:not([disabled]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
button:not([disabled]){color:red}
```

## prints {"mode":"copy"}: code

```
button:not([disabled]){color:red}
```
