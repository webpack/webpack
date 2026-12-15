## tokenizes: tokens

```
delim[0,1] ident[1,6] hash[6,9|7,9]# left-square-bracket[9,10] ident[10,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Hash[6,9] value="id" id name[7,9]
    prelude[3]: SimpleBlock[9,17] value="["
      value: Ident[10,16] value="target"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.class#id[target] {
}

```

## prints {"mode":"copy"}: code

```
.class#id[target] { }
```
