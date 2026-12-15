## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] ident[7,12] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[14,17]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="^"
      value[2]: Delim[6,7] value="="
      value[3]: Ident[7,12] value="https"
    prelude[1]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
[href^="https"] {
}

```

## prints {"mode":"copy"}: code

```
[href^=https] { }
```
