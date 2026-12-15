## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] hash[5,9|6,9]# comma[9,10] whitespace[10,12] hash[12,16|13,16]# whitespace[16,17] hash[17,21|18,21]# whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Hash[5,9] value="bar" id name[6,9]
    prelude[3]: Comma[9,10] value=","
    prelude[4]: Whitespace[10,12] value=" \n"
    prelude[5]: Hash[12,16] value="bar" id name[13,16]
    prelude[6]: Whitespace[16,17] value=" "
    prelude[7]: Hash[17,21] value="foo" id name[18,21]
    prelude[8]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo #bar,
#bar #foo {
}

```

## prints {"mode":"copy"}: code

```
#foo #bar, 
#bar #foo {}
```
