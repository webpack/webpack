## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## parses: errors

```
warning[10,11]:unexpected-right-curly-bracket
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
a { color }
```
