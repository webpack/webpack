## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] delim[5,6] ident[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[4,8]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="st0"
```

## parses: errors

```
warning[7,8]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.st0 {
  &s;
}

```

## prints {"mode":"minify"}: code

```
.st0{&s}
```

## prints {"mode":"copy"}: code

```
.st0{&s}
```
