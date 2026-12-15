## tokenizes: tokens

```
ident[0,2] whitespace[2,3] ident[3,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Ident[3,5] value="li"
    prelude[3]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
ul li {
}

```

## prints {"mode":"copy"}: code

```
ul li {}
```
