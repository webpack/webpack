## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Delim[5,6] value="+"
    prelude[6]: Whitespace[6,7] value=" "
    prelude[7]: Ident[7,8] value="c"
    prelude[8]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b + c {
}

```

## prints {"mode":"copy"}: code

```
a,
b + c {}
```
