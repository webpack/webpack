## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--x" name[2,5] value[6,11]
      value: Ident[6,11] value="foo\\"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo\\;
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo\\}
```

## prints {"mode":"copy"}: code

```
a{--x:foo\\
```
