## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] delim[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Delim[5,6] value="*"
    prelude[3]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo * {
}

```

## prints {"mode":"copy"}: code

```
#foo * {}
```
