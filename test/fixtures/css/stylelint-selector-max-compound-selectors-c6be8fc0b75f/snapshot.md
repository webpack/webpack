## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] colon[5,6] ident[6,25] whitespace[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Colon[5,6] value=":"
    prelude[4]: Ident[6,25] value="-webkit-full-screen"
    prelude[5]: Whitespace[25,26] value=" "
    prelude[6]: Ident[26,27] value="a"
    prelude[7]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo :-webkit-full-screen a {
}

```

## prints {"mode":"copy"}: code

```
.foo :-webkit-full-screen a {}
```
