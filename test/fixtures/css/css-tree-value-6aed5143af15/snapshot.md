## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,6|5,6] dimension[6,11|6,8|8,11]number right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Hash[4,6] value="1" name[5,6]
      value[1]: Dimension[6,11] name="AaB" value=0.2 name[8,11] value[6,8]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #1 0.2AaB;
}

```

## prints {"mode":"minify"}: code

```
a{p:#1.2aab}
```

## prints {"mode":"copy"}: code

```
a{p:#1.2AaB}
```
