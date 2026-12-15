## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,3] delim[3,4] delim[4,5] string[5,10|6,9] right-square-bracket[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: SimpleBlock[0,11] value="["
      value[0]: Ident[1,3] value="id"
      value[1]: Delim[3,4] value="~"
      value[2]: Delim[4,5] value="="
      value[3]: String[5,10] value="bar" value[6,9]
    prelude[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
[id~="bar"] {
}

```

## prints {"mode":"copy"}: code

```
[id~="bar"] { }
```
