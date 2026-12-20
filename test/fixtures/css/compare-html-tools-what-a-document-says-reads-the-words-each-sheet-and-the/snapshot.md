## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] whitespace[10,11] colon[11,12] whitespace[12,13] hash[13,20|14,20]# whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[3,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,21] name="color" name[5,10] value[13,20]
      value: Hash[13,20] value="ff0000" id name[14,20]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}
```

## prints {"mode":"copy"}: code

```
.a { color : #ff0000 }
```
