## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,11] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Ident[1,5] value="name"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,11] value="james"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[name="james"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[name=james]{color:red}
```

## prints {"mode":"copy"}: code

```
[name=james]{color:red}
```
