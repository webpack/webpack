## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,7] delim[7,8] delim[8,9] string[9,17|10,16] whitespace[17,18] right-square-bracket[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[20,23]
    prelude[0]: SimpleBlock[0,19] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,7] value="title"
      value[2]: Delim[7,8] value="~"
      value[3]: Delim[8,9] value="="
      value[4]: String[9,17] value="flower" value[10,16]
      value[5]: Whitespace[17,18] value=" "
    prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
[title~="flower"] {
}

```

## prints {"mode":"copy"}: code

```
[ title~="flower" ] { }
```
