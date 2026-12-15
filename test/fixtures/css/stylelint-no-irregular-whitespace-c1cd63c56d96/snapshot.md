## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] delim[7,8] string[8,17|9,16] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: SimpleBlock[0,18] value="["
      value[0]: Ident[1,7] value="data-y"
      value[1]: Delim[7,8] value="="
      value[2]: String[8,17] value="foo\tbar" value[9,16]
    prelude[1]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
[data-y="foo	bar"] {
}

```

## prints {"mode":"copy"}: code

```
[data-y="foo	bar"] {}
```
