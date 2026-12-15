## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] hash[5,9|6,9]# whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Hash[5,9] value="foo" id name[6,9]
    prelude[4]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
.bar #foo {
}

```

## prints {"mode":"copy"}: code

```
.bar #foo {}
```
