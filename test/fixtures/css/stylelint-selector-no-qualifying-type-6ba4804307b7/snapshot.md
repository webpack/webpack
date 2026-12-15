## tokenizes: tokens

```
ident[0,2] left-square-bracket[2,3] ident[3,9] right-square-bracket[9,10] delim[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: SimpleBlock[2,10] value="["
      value: Ident[3,9] value="target"
    prelude[2]: Delim[10,11] value="."
    prelude[3]: Ident[11,16] value="class"
    prelude[4]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
ul[target].class {
}

```

## prints {"mode":"copy"}: code

```
ul[target].class { }
```
