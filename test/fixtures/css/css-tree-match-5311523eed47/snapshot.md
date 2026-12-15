## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,14|5,14]# right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Hash[4,14] value="abcdef123" id name[5,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #abcdef123;
}

```

## prints {"mode":"minify"}: code

```
a{p:#abcdef123}
```

## prints {"mode":"copy"}: code

```
a{p:#abcdef123}
```
