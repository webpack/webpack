## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] ident[4,12] colon[12,13] ident[13,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[18,19]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  //property:value;
}

```

## prints {"mode":"minify"}: code

```
a{//property:value}
```

## prints {"mode":"copy"}: code

```
a{//property:value}
```
