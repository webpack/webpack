## tokenizes: tokens

```
whitespace[0,3] delim[3,4] ident[4,7] left-curly-bracket[7,8] delim[8,9] ident[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[3,10] block[7,10]
    prelude[0]: Delim[3,4] value="."
    prelude[1]: Ident[4,7] value="st0"
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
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


	.st0{&s
```
