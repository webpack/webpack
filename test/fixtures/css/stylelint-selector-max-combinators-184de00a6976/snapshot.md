## tokenizes: tokens

```
whitespace[0,1] delim[1,2] ident[2,5] comma[5,6] whitespace[6,8] ident[8,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[1,18] block[16,18]
    prelude[0]: Delim[1,2] value="."
    prelude[1]: Ident[2,5] value="foo"
    prelude[2]: Comma[5,6] value=","
    prelude[3]: Whitespace[6,8] value="\n\t"
    prelude[4]: Ident[8,11] value="bar"
    prelude[5]: Whitespace[11,12] value=" "
    prelude[6]: Ident[12,15] value="baz"
    prelude[7]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
bar baz {
}

```

## prints {"mode":"copy"}: code

```
	.foo,
	bar baz {}
```
