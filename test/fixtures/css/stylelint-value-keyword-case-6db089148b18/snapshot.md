## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="text-rendering" name[4,18] value[20,33]
      value: Ident[20,33] value="OptimizeSpeed"
```

## prints {"mode":"beautify"}: code

```
a {
  text-rendering: optimizespeed;
}

```

## prints {"mode":"minify"}: code

```
a{text-rendering:optimizespeed}
```

## prints {"mode":"copy"}: code

```
a { text-rendering: OptimizeSpeed; }
```
