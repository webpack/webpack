## tokenizes: tokens

```
ident[0,3] hash[3,7|4,7]# whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Hash[3,7] value="bar" id name[4,7]
    prelude[2]: Whitespace[7,8] value=" "
    prelude[3]: Delim[8,9] value="~"
    prelude[4]: Whitespace[9,10] value=" "
    prelude[5]: Ident[10,13] value="baz"
    prelude[6]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
foo#bar ~ baz {
}

```

## prints {"mode":"copy"}: code

```
foo#bar ~ baz {}
```
