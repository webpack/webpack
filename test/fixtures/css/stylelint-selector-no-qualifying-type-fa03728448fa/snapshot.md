## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] ident[5,10] whitespace[10,11] delim[11,12] whitespace[12,13] delim[13,14] ident[14,17] delim[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[24,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,10] value="class"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Delim[11,12] value=">"
    prelude[6]: Whitespace[12,13] value=" "
    prelude[7]: Delim[13,14] value="."
    prelude[8]: Ident[14,17] value="foo"
    prelude[9]: Delim[17,18] value="."
    prelude[10]: Ident[18,23] value="class"
    prelude[11]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo.class > .foo.class {
}

```

## prints {"mode":"copy"}: code

```
.foo.class > .foo.class { }
```
