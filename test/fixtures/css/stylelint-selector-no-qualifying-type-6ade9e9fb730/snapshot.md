## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] delim[4,5] whitespace[5,6] hash[6,9|7,9]# whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[10,13]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value="~"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Hash[6,9] value="id" id name[7,9]
    prelude[5]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
#id ~ #id {
}

```

## prints {"mode":"copy"}: code

```
#id ~ #id { }
```
