## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[6,9]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,5] value="p"
    prelude[3]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
#id p {
}

```

## prints {"mode":"copy"}: code

```
#id p { }
```
