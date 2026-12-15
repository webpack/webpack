## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,6|4,5] right-square-bracket[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] whitespace[10,11] left-square-bracket[11,12] ident[12,13] delim[13,14] string[14,18|15,17] right-square-bracket[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,10] block[8,10]
    prelude[0]: SimpleBlock[0,7] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,6] value=" " value[4,5]
    prelude[1]: Whitespace[7,8] value=" "
  rules[1]: QualifiedRule[11,22] block[20,22]
    prelude[0]: SimpleBlock[11,19] value="["
      value[0]: Ident[12,13] value="a"
      value[1]: Delim[13,14] value="="
      value[2]: String[14,18] value="  " value[15,17]
    prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
[a=" "] {
}
[a="  "] {
}

```

## prints {"mode":"copy"}: code

```
[a=" "] {} [a="  "] {}
```
