## tokenizes: tokens

```
delim[0,1] hash[1,4|2,4]# whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Hash[1,4] value="id" id name[2,4]
    prelude[2]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
*#id {
}

```

## prints {"mode":"copy"}: code

```
*#id {}
```
