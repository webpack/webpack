## tokenizes: tokens

```
hash[0,4|1,4]# colon[4,5] ident[5,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Ident[5,10] value="hover"
    prelude[3]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo:hover {
}

```

## prints {"mode":"copy"}: code

```
#foo:hover {}
```
