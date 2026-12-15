## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] delim[9,10] left-square-bracket[10,11] ident[11,20] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[7,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,24] block[22,24]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: SimpleBlock[10,21] value="["
        value: Ident[11,20] value="attribute"
      prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
.class {
  &[attribute] {
  }
}

```

## prints {"mode":"copy"}: code

```
.class { &[attribute] {} }
```
