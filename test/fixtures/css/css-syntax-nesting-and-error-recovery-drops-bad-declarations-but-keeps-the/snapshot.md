## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  color;
}

```

## prints {"mode":"minify"}: code

```
a{color}
```

## prints {"mode":"copy"}: code

```
a{ color }
```
