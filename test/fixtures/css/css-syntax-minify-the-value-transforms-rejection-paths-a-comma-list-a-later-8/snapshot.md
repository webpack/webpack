## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer semicolon[23,24] ident[24,34] colon[34,35] ident[35,42] whitespace[42,43] dimension[43,45|43,44|44,45]integer comma[45,46] ident[46,63] whitespace[63,64] dimension[64,66|64,65|65,66]integer right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="transition" name[2,12] value[13,23]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
    declarations[1]: Declaration[24,66] name="transition" name[24,34] value[35,66]
      value[0]: Ident[35,42] value="opacity"
      value[1]: Whitespace[42,43] value=" "
      value[2]: Dimension[43,45] name="s" value=1 integer name[44,45] value[43,44]
      value[3]: Comma[45,46] value=","
      value[4]: Ident[46,63] value="-webkit-transform"
      value[5]: Whitespace[63,64] value=" "
      value[6]: Dimension[64,66] name="s" value=1 integer name[65,66] value[64,65]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 1s;
  transition:
    opacity 1s,
    -webkit-transform 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s;transition:opacity 1s,-webkit-transform 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s;transition:opacity 1s,-webkit-transform 1s}
```
