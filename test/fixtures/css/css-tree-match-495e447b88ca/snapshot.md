## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,10|5,10]# right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: Hash[4,10] value="--foo" id name[5,10]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #--foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:#--foo}
```

## prints {"mode":"copy"}: code

```
a{p:#--foo}
```
