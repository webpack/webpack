## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,12|5,12]# right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: Hash[4,12] value="abcdef1" id name[5,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #abcdef1;
}

```

## prints {"mode":"minify"}: code

```
a{p:#abcdef1}
```

## prints {"mode":"copy"}: code

```
a{p:#abcdef1}
```
