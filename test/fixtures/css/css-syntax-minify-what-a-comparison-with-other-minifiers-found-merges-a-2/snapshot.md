## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] delim[13,14] ident[14,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="container" name[2,11] value[12,25]
      value[0]: Ident[12,13] value="x"
      value[1]: Delim[13,14] value="/"
      value[2]: Ident[14,25] value="inline-size"
```

## prints {"mode":"beautify"}: code

```
a {
  container: x/inline-size;
}

```

## prints {"mode":"minify"}: code

```
a{container:x/inline-size}
```

## prints {"mode":"copy"}: code

```
a{container:x/inline-size}
```
