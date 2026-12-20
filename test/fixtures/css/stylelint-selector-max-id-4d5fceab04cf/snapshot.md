## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] hash[5,9|6,9]# whitespace[9,10] hash[10,14|11,14]# whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Hash[5,9] value="bar" id name[6,9]
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Hash[10,14] value="baz" id name[11,14]
    prelude[5]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo #bar #baz {
}

```

## prints {"mode":"copy"}: code

```
#foo #bar #baz {}
```
