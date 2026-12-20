## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[8,9]:newline-in-string bad-string[4,8|5,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,8]
      value: BadString[4,8] value="'asd" value[5,8]
```

## parses: errors

```
warning[8,9]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  p: 'asd
;
}

```

## prints {"mode":"minify"}: code

```
a{p:'asd
}
```

## prints {"mode":"copy"}: code

```
a{p:'asd
}
```
