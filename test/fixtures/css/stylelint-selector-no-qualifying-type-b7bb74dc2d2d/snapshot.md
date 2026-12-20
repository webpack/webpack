## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] right-square-bracket[7,8] delim[8,9] ident[9,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: SimpleBlock[0,8] value="["
      value: Ident[1,7] value="target"
    prelude[1]: Delim[8,9] value="."
    prelude[2]: Ident[9,14] value="class"
    prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
[target].class {
}

```

## prints {"mode":"copy"}: code

```
[target].class { }
```
