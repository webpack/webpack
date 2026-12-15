## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,11] colon[11,12] ident[12,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  +property: value;
}

```

## prints {"mode":"minify"}: code

```
a{+property:value}
```

## prints {"mode":"copy"}: code

```
a{+property:value}
```
