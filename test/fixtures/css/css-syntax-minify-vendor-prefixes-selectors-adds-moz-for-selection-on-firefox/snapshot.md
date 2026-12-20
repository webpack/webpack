## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,11] value="selection"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
::selection {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::selection{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 40"]}}: code

```
::-moz-selection{color:red}::selection{color:red}
```

## prints {"mode":"copy"}: code

```
::selection{color:red}
```
