## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,4] delim[4,5] string[5,10|6,9] right-square-bracket[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: SimpleBlock[0,11] value="["
      value[0]: Ident[1,4] value="foo"
      value[1]: Delim[4,5] value="="
      value[2]: String[5,10] value="bar" value[6,9]
    prelude[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
[foo="bar"] {
}

```

## prints {"mode":"copy"}: code

```
[foo='bar'] {}
```
