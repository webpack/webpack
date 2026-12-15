## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] string[7,15|8,14] whitespace[15,16] ident[16,17] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: SimpleBlock[0,18] value="["
      value[0]: Ident[1,6] value="frame"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,15] value="hsides" value[8,14]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,17] value="i"
    prelude[1]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
[frame="hsides" i] {
}

```

## prints {"mode":"copy"}: code

```
[frame="hsides" i] { }
```
