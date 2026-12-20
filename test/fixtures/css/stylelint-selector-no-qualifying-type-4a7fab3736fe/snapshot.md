## tokenizes: tokens

```
ident[0,2] left-square-bracket[2,3] ident[3,9] delim[9,10] ident[10,16] right-square-bracket[16,17] delim[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[24,27]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: SimpleBlock[2,17] value="["
      value[0]: Ident[3,9] value="target"
      value[1]: Delim[9,10] value="="
      value[2]: Ident[10,16] value="_blank"
    prelude[2]: Delim[17,18] value="."
    prelude[3]: Ident[18,23] value="class"
    prelude[4]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
ul[target="_blank"].class {
}

```

## prints {"mode":"copy"}: code

```
ul[target=_blank].class { }
```
