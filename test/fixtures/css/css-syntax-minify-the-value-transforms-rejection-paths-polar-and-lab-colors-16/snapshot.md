## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,9|5,9]# right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="x" name[2,3] value[4,9]
      value: Hash[4,9] value="fff0" id name[5,9]
```

## prints {"mode":"beautify"}: code

```
a {
  x: #fff0;
}

```

## prints {"mode":"minify"}: code

```
a{x:#fff0}
```

## prints {"mode":"copy"}: code

```
a{x:#fff0}
```
