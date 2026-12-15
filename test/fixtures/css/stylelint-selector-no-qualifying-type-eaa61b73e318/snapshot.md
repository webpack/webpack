## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] delim[7,8] ident[8,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: SimpleBlock[0,15] value="["
      value[0]: Ident[1,7] value="target"
      value[1]: Delim[7,8] value="="
      value[2]: Ident[8,14] value="_blank"
    prelude[1]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
[target="_blank"] {
}

```

## prints {"mode":"copy"}: code

```
[target=_blank] { }
```
