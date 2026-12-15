## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] delim[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[5,6]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  !!!;
}

```

## prints {"mode":"minify"}: code

```
a{!!!}
```

## prints {"mode":"copy"}: code

```
a{!!!}
```
