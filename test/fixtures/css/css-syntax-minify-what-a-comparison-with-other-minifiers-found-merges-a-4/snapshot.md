## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] delim[13,14] ident[14,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="container" name[2,11] value[12,18]
      value[0]: Ident[12,13] value="a"
      value[1]: Delim[13,14] value="/"
      value[2]: Ident[14,18] value="size"
```

## prints {"mode":"beautify"}: code

```
a {
  container: a/size;
}

```

## prints {"mode":"minify"}: code

```
a{container:a/size}
```

## prints {"mode":"copy"}: code

```
a{container:a/size}
```
