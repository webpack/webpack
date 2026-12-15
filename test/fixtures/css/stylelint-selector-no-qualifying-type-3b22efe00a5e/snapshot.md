## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] hash[8,11|9,11]# whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Hash[8,11] value="id" id name[9,11]
    prelude[5]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover #id {
}

```

## prints {"mode":"copy"}: code

```
a:hover #id { }
```
