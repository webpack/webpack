## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,13|5,13]# right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Hash[4,13] value="a1b2c3d4" id name[5,13]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #a1b2c3d4;
}

```

## prints {"mode":"minify"}: code

```
a{p:#a1b2c3d4}
```

## prints {"mode":"copy"}: code

```
a{p:#a1b2c3d4}
```
