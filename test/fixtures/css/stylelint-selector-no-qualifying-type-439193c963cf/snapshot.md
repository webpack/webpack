## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[4,7]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
#id {
}

```

## prints {"mode":"copy"}: code

```
#id { }
```
