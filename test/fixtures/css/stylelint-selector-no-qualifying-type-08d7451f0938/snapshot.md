## tokenizes: tokens

```
ident[0,3] hash[3,9|4,9]# colon[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,9] value="thing" id name[4,9]
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Ident[10,15] value="hover"
    prelude[4]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
div#thing:hover {
}

```

## prints {"mode":"copy"}: code

```
div#thing:hover { }
```
