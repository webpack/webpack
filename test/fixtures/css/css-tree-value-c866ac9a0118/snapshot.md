## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,7|5,7]# dimension[7,12|7,9|9,12]number right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Hash[4,7] value="a1" id name[5,7]
      value[1]: Dimension[7,12] name="AaB" value=0.2 name[9,12] value[7,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #a1 0.2AaB;
}

```

## prints {"mode":"minify"}: code

```
a{p:#a1.2aab}
```

## prints {"mode":"copy"}: code

```
a{p:#a1.2AaB}
```
