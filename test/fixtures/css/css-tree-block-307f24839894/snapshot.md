## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,6] colon[6,7] whitespace[7,8] ident[8,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[13,14]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  !foo: value;
}

```

## prints {"mode":"minify"}: code

```
a{!foo: value}
```

## prints {"mode":"copy"}: code

```
a{!foo: value}
```
