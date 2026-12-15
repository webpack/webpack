## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] delim[6,7] ident[7,10] comma[10,11] whitespace[11,12] hash[12,16|13,16]# delim[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,10] value="bar"
    prelude[6]: Comma[10,11] value=","
    prelude[7]: Whitespace[11,12] value=" "
    prelude[8]: Hash[12,16] value="foo" id name[13,16]
    prelude[9]: Delim[16,17] value="."
    prelude[10]: Ident[17,20] value="baz"
    prelude[11]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
.bar,
#foo.baz {
}

```

## prints {"mode":"copy"}: code

```
.foo, .bar, #foo.baz {}
```
