## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] ident[5,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Hash[0,4] value="bar" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Ident[5,8] value="div"
    prelude[3]: Delim[8,9] value="."
    prelude[4]: Ident[9,12] value="foo"
    prelude[5]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
#bar div.foo {
}

```

## prints {"mode":"copy"}: code

```
#bar div.foo {}
```
