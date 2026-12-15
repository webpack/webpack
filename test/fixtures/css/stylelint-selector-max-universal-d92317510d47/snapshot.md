## tokenizes: tokens

```
delim[0,1] whitespace[1,2] left-square-bracket[2,3] ident[3,7] delim[7,8] delim[8,9] ident[9,11] right-square-bracket[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: SimpleBlock[2,12] value="["
      value[0]: Ident[3,7] value="lang"
      value[1]: Delim[7,8] value="^"
      value[2]: Delim[8,9] value="="
      value[3]: Ident[9,11] value="en"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
* [lang^="en"] {
}

```

## prints {"mode":"copy"}: code

```
* [lang^=en] {}
```
