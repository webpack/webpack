## tokenizes: tokens

```
hash[0,4|1,4]# delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Delim[4,5] value="."
    prelude[2]: Ident[5,8] value="bar"
    prelude[3]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo.bar {
}

```

## prints {"mode":"copy"}: code

```
#foo.bar {}
```
