## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] delim[9,10] hash[10,13|11,13]# whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,16] block[14,16]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Hash[10,13] value="id" id name[11,13]
      prelude[2]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
.class {
  &#id {
  }
}

```

## prints {"mode":"copy"}: code

```
.class { &#id {} }
```
