## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,4] value="\n\t"
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,8] value="foo"
    prelude[5]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
.foo {
}

```

## prints {"mode":"copy"}: code

```
a,
	.foo {}
```
