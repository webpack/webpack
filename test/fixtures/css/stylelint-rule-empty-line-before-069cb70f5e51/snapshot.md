## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[4,8] block[6,8]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}

```

## prints {"mode":"copy"}: code

```
"\r\n\r\na {}"
```
