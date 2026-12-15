## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[6,7]:newline-in-string bad-string[4,6|5,6] whitespace[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="b" name[2,3] value[4,6]
      value: BadString[4,6] value="\"c" value[5,6]
```

## parses: errors

```
warning[6,7]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  b: "c
;
}

```

## prints {"mode":"minify"}: code

```
a{b:"c
}
```

## prints {"mode":"copy"}: code

```
a{b:"c

```
