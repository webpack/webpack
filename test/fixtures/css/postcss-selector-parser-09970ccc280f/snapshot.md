## tokenizes: tokens

```
ident[0,23] colon[23,24] whitespace[24,25] ident[25,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[34,45]
    prelude[0]: Ident[0,23] value="-moz-osx-font-smoothing"
    prelude[1]: Colon[23,24] value=":"
    prelude[2]: Whitespace[24,25] value=" "
    prelude[3]: Ident[25,34] value="grayscale"
    declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
-moz-osx-font-smoothing: grayscale {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
-moz-osx-font-smoothing: grayscale{color:red}
```

## prints {"mode":"copy"}: code

```
-moz-osx-font-smoothing: grayscale{color:red}
```
