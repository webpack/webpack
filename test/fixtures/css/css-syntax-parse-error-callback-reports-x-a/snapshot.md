## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] whitespace[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[2,6]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
```

## parses: errors

```
warning[5,6]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.x {
  a;
}

```

## prints {"mode":"minify"}: code

```
.x{a}
```

## prints {"mode":"copy"}: code

```
.x{a }
```
