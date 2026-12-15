## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] whitespace[9,10] colon[10,11] whitespace[11,12] hash[12,19|13,19]# whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="s"
    declarations: Declaration[4,20] name="color" name[4,9] value[12,19]
      value: Hash[12,19] value="ff0000" id name[13,19]
```

## prints {"mode":"beautify"}: code

```
.s {
  color: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
.s{color:red}
```

## prints {"mode":"copy"}: code

```
.s{ color : #ff0000 }
```
