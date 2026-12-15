## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,7] hash[7,11|8,11]# whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,7] value=" \n"
    prelude[3]: Hash[7,11] value="bar" id name[8,11]
    prelude[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo,
#bar {
}

```

## prints {"mode":"copy"}: code

```
#foo, 
#bar {}
```
