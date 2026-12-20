## tokenizes: tokens

```
ident[0,2] whitespace[2,3] delim[3,4] whitespace[4,5] ident[5,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Delim[3,4] value=">"
    prelude[3]: Whitespace[4,5] value=" "
    prelude[4]: Ident[5,7] value="li"
    prelude[5]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
ul > li {
}

```

## prints {"mode":"copy"}: code

```
ul > li {}
```
