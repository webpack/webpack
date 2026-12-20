## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,18] semicolon[18,19] ident[19,33] colon[33,34] ident[34,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="container-name" name[2,16] value[17,18]
      value: Ident[17,18] value="x"
    declarations[1]: Declaration[19,45] name="container-type" name[19,33] value[34,45]
      value: Ident[34,45] value="inline-size"
```

## prints {"mode":"beautify"}: code

```
a {
  container-name: x;
  container-type: inline-size;
}

```

## prints {"mode":"minify"}: code

```
a{container:x/inline-size}
```

## prints {"mode":"copy"}: code

```
a{container-name:x;container-type:inline-size}
```
