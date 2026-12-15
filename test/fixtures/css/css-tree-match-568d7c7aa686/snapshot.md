## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] comma[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,8] value="a"
      value[4]: Comma[8,9] value=","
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
a{p:a, a,}
```
