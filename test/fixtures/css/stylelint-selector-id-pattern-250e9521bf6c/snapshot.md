## tokenizes: tokens

```
hash[0,6|1,6]# whitespace[6,7] delim[7,8] whitespace[8,9] hash[9,13|10,13]# whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Hash[0,6] value="ABABA" id name[1,6]
    prelude[1]: Whitespace[6,7] value=" "
    prelude[2]: Delim[7,8] value=">"
    prelude[3]: Whitespace[8,9] value=" "
    prelude[4]: Hash[9,13] value="bar" id name[10,13]
    prelude[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
#ABABA > #bar {
}

```

## prints {"mode":"copy"}: code

```
#ABABA > #bar {}
```
