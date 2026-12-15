## tokenizes: tokens

```
hash[0,3|1,3]# delim[3,4] ident[4,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[10,13]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,9] value="class"
    prelude[3]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
#id.class {
}

```

## prints {"mode":"copy"}: code

```
#id.class { }
```
