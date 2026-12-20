## tokenizes: tokens

```
hash[0,3|1,3]# delim[3,4] ident[4,9] left-square-bracket[9,10] ident[10,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,9] value="class"
    prelude[3]: SimpleBlock[9,17] value="["
      value: Ident[10,16] value="target"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
#id.class[target] {
}

```

## prints {"mode":"copy"}: code

```
#id.class[target] { }
```
