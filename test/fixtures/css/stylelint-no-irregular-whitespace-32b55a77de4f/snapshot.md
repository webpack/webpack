## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,4] delim[4,5] string[5,11|6,10] right-square-bracket[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,12] value="["
      value[0]: Ident[2,4] value="id"
      value[1]: Delim[4,5] value="="
      value[2]: String[5,11] value="f oo" value[6,10]
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a[id="f oo"] {
}

```

## prints {"mode":"copy"}: code

```
a[id='f oo'] {}
```
