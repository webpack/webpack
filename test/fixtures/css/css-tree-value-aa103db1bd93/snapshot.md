## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,11|5,11]# right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value: Hash[4,11] value="abc123" id name[5,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #abc123;
}

```

## prints {"mode":"minify"}: code

```
a{p:#abc123}
```

## prints {"mode":"copy"}: code

```
a{p:#abc123}
```
