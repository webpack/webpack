## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value: Function[4,7] name="a" name[4,5]
        value: RightCurlyBracket[6,7] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a(});
}

```

## prints {"mode":"minify"}: code

```
a{p:a(})}
```

## prints {"mode":"copy"}: code

```
a{p:a(}
```
