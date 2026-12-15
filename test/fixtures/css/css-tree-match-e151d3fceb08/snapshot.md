## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] comma[5,6] ident[6,7] comma[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Ident[6,7] value="a"
      value[3]: Comma[7,8] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  p: a, a,;
}

```

## prints {"mode":"minify"}: code

```
a{p:a,a,}
```

## prints {"mode":"copy"}: code

```
a{p:a,a,}
```
