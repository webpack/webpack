## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] hash[6,10|7,10]# whitespace[10,11] delim[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Hash[6,10] value="bar" id name[7,10]
    prelude[5]: Whitespace[10,11] value=" "
    prelude[6]: Delim[11,12] value=">"
    prelude[7]: Whitespace[12,13] value=" "
    prelude[8]: Ident[13,16] value="div"
    prelude[9]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
#bar > div {
}

```

## prints {"mode":"copy"}: code

```
.foo, #bar > div {}
```
