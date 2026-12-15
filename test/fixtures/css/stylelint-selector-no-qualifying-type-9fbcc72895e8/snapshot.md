## tokenizes: tokens

```
hash[0,3|1,3]# comma[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[7,10]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,6] value="p"
    prelude[4]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
#id,
p {
}

```

## prints {"mode":"copy"}: code

```
#id, p { }
```
