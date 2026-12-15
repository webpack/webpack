## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] delim[6,7] delim[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[5,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.test {
  //color:red;
}

```

## prints {"mode":"minify"}: code

```
.test{//color:red}
```

## prints {"mode":"copy"}: code

```
.test{//color:red}
```
