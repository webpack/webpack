## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,10] delim[10,11] string[11,16|12,15] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,17] value="["
      value[0]: Ident[2,10] value="data-foo"
      value[1]: Delim[10,11] value="="
      value[2]: String[11,16] value="bar" value[12,15]
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a[data-foo="bar"] {
}

```

## prints {"mode":"copy"}: code

```
a[data-foo="bar"] { }
```
