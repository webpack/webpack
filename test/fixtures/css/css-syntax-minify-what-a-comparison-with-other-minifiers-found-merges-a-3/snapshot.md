## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,21] semicolon[21,22] ident[22,36] colon[36,37] ident[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="container-type" name[2,16] value[17,21]
      value: Ident[17,21] value="size"
    declarations[1]: Declaration[22,38] name="container-name" name[22,36] value[37,38]
      value: Ident[37,38] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  container-type: size;
  container-name: a;
}

```

## prints {"mode":"minify"}: code

```
a{container:a/size}
```

## prints {"mode":"copy"}: code

```
a{container-type:size;container-name:a}
```
