## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] delim[7,8] string[8,16|9,15] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: SimpleBlock[0,17] value="["
      value[0]: Ident[1,6] value="title"
      value[1]: Delim[6,7] value="~"
      value[2]: Delim[7,8] value="="
      value[3]: String[8,16] value="flower" value[9,15]
    prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
[title~="flower"] {
}

```

## prints {"mode":"copy"}: code

```
[title~="flower"] { }
```
