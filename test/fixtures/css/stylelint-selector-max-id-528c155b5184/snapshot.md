## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] hash[5,9|6,9]# whitespace[9,10] hash[10,14|11,14]# colon[14,15] function[15,19|15,18] hash[19,24|20,24]# right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Hash[5,9] value="bar" id name[6,9]
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Hash[10,14] value="baz" id name[11,14]
    prelude[5]: Colon[14,15] value=":"
    prelude[6]: Function[15,25] name="not" name[15,18]
      value: Hash[19,24] value="quux" id name[20,24]
    prelude[7]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo #bar #baz:not(#quux) {
}

```

## prints {"mode":"copy"}: code

```
#foo #bar #baz:not(#quux) {}
```
