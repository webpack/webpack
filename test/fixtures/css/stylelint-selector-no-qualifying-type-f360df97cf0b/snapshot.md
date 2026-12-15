## tokenizes: tokens

```
hash[0,3|1,3]# comma[3,4] whitespace[4,5] hash[5,8|6,8]# whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[9,12]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Hash[5,8] value="id" id name[6,8]
    prelude[4]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
#id,
#id {
}

```

## prints {"mode":"copy"}: code

```
#id, #id { }
```
