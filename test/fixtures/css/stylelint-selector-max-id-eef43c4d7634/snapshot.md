## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,7] hash[7,11|8,11]# whitespace[11,12] hash[12,16|13,16]# whitespace[16,17] hash[17,21|18,21]# whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,7] value=" \n"
    prelude[3]: Hash[7,11] value="bar" id name[8,11]
    prelude[4]: Whitespace[11,12] value=" "
    prelude[5]: Hash[12,16] value="baz" id name[13,16]
    prelude[6]: Whitespace[16,17] value=" "
    prelude[7]: Hash[17,21] value="foo" id name[18,21]
    prelude[8]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo,
#bar #baz #foo {
}

```

## prints {"mode":"copy"}: code

```
#foo, 
#bar #baz #foo {}
```
