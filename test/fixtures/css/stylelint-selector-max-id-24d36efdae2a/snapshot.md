## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] hash[5,9|6,9]# whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Hash[5,9] value="bar" id name[6,9]
    prelude[3]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo #bar {
}

```

## prints {"mode":"copy"}: code

```
#foo #bar {}
```
