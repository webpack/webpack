## tokenizes: tokens

```
hash[0,7|1,7]# whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Hash[0,7] value="jubjub" id name[1,7]
    prelude[1]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
#jubjub {
}

```

## prints {"mode":"copy"}: code

```
#jubjub {}
```
