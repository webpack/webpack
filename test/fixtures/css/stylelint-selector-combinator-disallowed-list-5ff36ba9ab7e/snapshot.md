## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Ident[5,6] value="c"
    prelude[6]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b c {
}

```

## prints {"mode":"copy"}: code

```
a,
b c {}
```
