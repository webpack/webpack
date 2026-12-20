## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,8] delim[8,9] string[9,16|10,15] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,17] value="["
      value[0]: Ident[2,8] value="data-x"
      value[1]: Delim[8,9] value="="
      value[2]: String[9,16] value=".gone" value[10,15]
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
a[data-x=".gone"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a[data-x=".gone"]{color:red}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
a[data-x=".gone"]{color:red}
```

## prints {"mode":"copy"}: code

```
a[data-x=".gone"]{color:red}
```
