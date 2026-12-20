## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,5] comma[5,6] whitespace[6,7] delim[7,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,5] value="foo"
    prelude[3]: Comma[5,6] value=","
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value="&"
    prelude[6]: Delim[8,9] value="."
    prelude[7]: Ident[9,12] value="bar"
    prelude[8]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
&.foo,
&.bar {
}

```

## prints {"mode":"copy"}: code

```
&.foo, &.bar {}
```
