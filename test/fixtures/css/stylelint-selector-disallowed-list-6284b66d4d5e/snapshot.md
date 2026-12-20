## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] left-square-bracket[6,7] ident[7,16] delim[16,17] string[17,20|18,19] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: SimpleBlock[6,21] value="["
      value[0]: Ident[7,16] value="data-auto"
      value[1]: Delim[16,17] value="="
      value[2]: String[17,20] value="1" value[18,19]
    prelude[5]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
[data-auto="1"] {
}

```

## prints {"mode":"copy"}: code

```
.foo, [data-auto="1"] {}
```
