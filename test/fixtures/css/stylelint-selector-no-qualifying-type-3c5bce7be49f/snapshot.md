## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] delim[8,9] ident[9,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Delim[8,9] value="."
    prelude[5]: Ident[9,14] value="class"
    prelude[6]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover .class {
}

```

## prints {"mode":"copy"}: code

```
a:hover .class { }
```
