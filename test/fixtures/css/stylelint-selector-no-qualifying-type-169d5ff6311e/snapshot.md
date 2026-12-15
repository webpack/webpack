## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] hash[4,7|5,7]# whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Hash[4,7] value="id" id name[5,7]
    prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
#id #id {
}

```

## prints {"mode":"copy"}: code

```
#id #id { }
```
