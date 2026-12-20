## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value="+"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,7] value="p"
    prelude[5]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
#id + p {
}

```

## prints {"mode":"copy"}: code

```
#id + p { }
```
