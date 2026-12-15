## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[2,5]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
```

## parses: errors

```
warning[4,5]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.a {
  %;
}

```

## prints {"mode":"minify"}: code

```
.a{%}
```

## prints {"mode":"copy"}: code

```
.a{%}
```
