## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] hash[4,8|5,8]# whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[2,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,11] block[9,11]
      prelude[0]: Hash[4,8] value="bar" id name[5,8]
      prelude[1]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  #bar {
  }
}

```

## prints {"mode":"copy"}: code

```
a { #bar {} }
```
