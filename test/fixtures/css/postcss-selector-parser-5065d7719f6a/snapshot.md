## tokenizes: tokens

```
delim[0,1] ident[1,6] hash[6,10|7,10]# left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="foo\\"
    prelude[2]: Hash[6,10] value="bar" id name[7,10]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo\\#bar {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo\\#bar{color:red}
```

## prints {"mode":"copy"}: code

```
.foo\\#bar{color:red}
```
