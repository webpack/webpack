## tokenizes: tokens

```
ident[0,1] whitespace[1,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,3] value="\n\t"
    prelude[2]: Ident[3,4] value="b"
    prelude[3]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
a b {
}

```

## prints {"mode":"copy"}: code

```
a
	b {}
```
