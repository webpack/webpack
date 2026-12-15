## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] hash[7,11|8,11]# whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,14] block[12,14]
      prelude[0]: Hash[7,11] value="bar" id name[8,11]
      prelude[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo {
  #bar {
  }
}

```

## prints {"mode":"copy"}: code

```
#foo { #bar {} }
```
