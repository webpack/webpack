## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] whitespace[2,3] ident[3,9] delim[9,10] string[10,18|11,17] whitespace[18,19] right-square-bracket[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[21,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,20] value="["
      value[0]: Whitespace[2,3] value=" "
      value[1]: Ident[3,9] value="target"
      value[2]: Delim[9,10] value="="
      value[3]: String[10,18] value="_blank" value[11,17]
      value[4]: Whitespace[18,19] value=" "
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a[target="_blank"] {
}

```

## prints {"mode":"copy"}: code

```
a[ target="_blank" ] { }
```
