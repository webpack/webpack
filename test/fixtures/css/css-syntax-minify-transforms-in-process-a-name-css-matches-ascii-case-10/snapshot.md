## tokenizes: tokens

```
hash[0,3|1,3]# delim[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude[0]: Hash[0,3] value="Id" id name[1,3]
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,9] value="Class"
    declarations: Declaration[10,13] name="a" name[10,11] value[12,13]
      value: Ident[12,13] value="b"
```

## prints {"mode":"beautify"}: code

```
#Id.Class {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
#Id.Class{a:b}
```

## prints {"mode":"copy"}: code

```
#Id.Class{a:b}
```
