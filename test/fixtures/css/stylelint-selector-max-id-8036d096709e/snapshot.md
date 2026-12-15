## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] hash[5,9|6,9]# colon[9,10] function[10,14|10,13] hash[14,18|15,18]# right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Hash[5,9] value="bar" id name[6,9]
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Function[10,19] name="not" name[10,13]
      value: Hash[14,18] value="baz" id name[15,18]
    prelude[5]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo #bar:not(#baz) {
}

```

## prints {"mode":"copy"}: code

```
#foo #bar:not(#baz) {}
```
