## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,9] right-square-bracket[9,10] delim[10,11] ident[11,14] comma[14,15] whitespace[15,16] left-square-bracket[16,17] ident[17,25] right-square-bracket[25,26] whitespace[26,27] delim[27,28] ident[28,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[32,34]
    prelude[0]: SimpleBlock[0,10] value="["
      value: Ident[1,9] value="disabled"
    prelude[1]: Delim[10,11] value="."
    prelude[2]: Ident[11,14] value="foo"
    prelude[3]: Comma[14,15] value=","
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: SimpleBlock[16,26] value="["
      value: Ident[17,25] value="disabled"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: Delim[27,28] value="."
    prelude[8]: Ident[28,31] value="foo"
    prelude[9]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
[disabled].foo,
[disabled] .foo {
}

```

## prints {"mode":"copy"}: code

```
[disabled].foo, [disabled] .foo {}
```
