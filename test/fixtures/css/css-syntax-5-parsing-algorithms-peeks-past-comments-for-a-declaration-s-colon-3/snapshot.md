## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  b;
}

```

## prints {"mode":"minify"}: code

```
a{b}
```

## prints {"mode":"copy"}: code

```
a{b
```
