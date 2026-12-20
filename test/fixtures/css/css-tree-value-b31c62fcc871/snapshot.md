## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,7|5,7]# right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value: Hash[4,7] value="id" id name[5,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #id;
}

```

## prints {"mode":"minify"}: code

```
a{p:#id}
```

## prints {"mode":"copy"}: code

```
a{p:#id}
```
