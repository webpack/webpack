## tokenizes: tokens

```
ident[0,3] delim[3,4] ident[4,9] hash[9,15|10,15]# whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,9] value="class"
    prelude[3]: Hash[9,15] value="thing" id name[10,15]
    prelude[4]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
div.class#thing {
}

```

## prints {"mode":"copy"}: code

```
div.class#thing { }
```
