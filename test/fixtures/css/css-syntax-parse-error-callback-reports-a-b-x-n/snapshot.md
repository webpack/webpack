## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[6,7]:newline-in-string bad-string[4,6|5,6] whitespace[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="b" name[2,3] value[4,6]
      value: BadString[4,6] value="\"x" value[5,6]
```

## parses: errors

```
warning[6,7]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  b: "x
;
}

```

## prints {"mode":"minify"}: code

```
a{b:"x
}
```

## prints {"mode":"copy"}: code

```
a{b:"x
}
```
