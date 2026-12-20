## tokenizes: tokens

```
ident[0,3] hash[3,7|4,7]# whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,7] value="foo" id name[4,7]
    prelude[2]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
div#foo {
}

```

## prints {"mode":"copy"}: code

```
div#foo {}
```
