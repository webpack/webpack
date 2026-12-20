## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,5] delim[5,6] string[6,16|7,15] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,17] value="["
      value[0]: Ident[2,5] value="rel"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,16] value="external" value[7,15]
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a[rel="external"] {
}

```

## prints {"mode":"copy"}: code

```
a[rel="external"] {}
```
