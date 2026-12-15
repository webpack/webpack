## tokenizes: tokens

```
delim[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] delim[7,8] ident[8,10] right-square-bracket[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: SimpleBlock[1,11] value="["
      value[0]: Ident[2,6] value="lang"
      value[1]: Delim[6,7] value="^"
      value[2]: Delim[7,8] value="="
      value[3]: Ident[8,10] value="en"
    prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
*[lang^="en"] {
}

```

## prints {"mode":"copy"}: code

```
*[lang^=en] {}
```
