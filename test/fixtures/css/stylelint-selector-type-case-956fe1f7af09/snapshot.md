## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Hash[0,4] value="bar" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
#bar {
}

```

## prints {"mode":"copy"}: code

```
#bar {}
```
