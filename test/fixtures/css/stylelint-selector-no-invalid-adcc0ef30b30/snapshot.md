## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,4] delim[4,5] delim[5,6] ident[6,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: SimpleBlock[0,10] value="["
      value[0]: Ident[1,4] value="foo"
      value[1]: Delim[4,5] value="="
      value[2]: Delim[5,6] value="="
      value[3]: Ident[6,9] value="bar"
    prelude[1]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
[foo==bar] {
}

```

## prints {"mode":"copy"}: code

```
[foo==bar] {}
```
