## tokenizes: tokens

```
ident[0,3] left-square-bracket[3,4] ident[4,8] delim[8,9] delim[9,10] string[10,17|11,16] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: SimpleBlock[3,18] value="["
      value[0]: Ident[4,8] value="lang"
      value[1]: Delim[8,9] value="~"
      value[2]: Delim[9,10] value="="
      value[3]: String[10,17] value="en-us" value[11,16]
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
div[lang~="en-us"] {
}

```

## prints {"mode":"copy"}: code

```
div[lang~="en-us"] { }
```
