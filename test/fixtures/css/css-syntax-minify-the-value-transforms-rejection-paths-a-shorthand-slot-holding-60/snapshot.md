## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="border-style" name[2,14] value[15,19]
      value: Ident[15,19] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  border-style: none;
}

```

## prints {"mode":"minify"}: code

```
a{border-style:none}
```

## prints {"mode":"copy"}: code

```
a{border-style:none}
```
