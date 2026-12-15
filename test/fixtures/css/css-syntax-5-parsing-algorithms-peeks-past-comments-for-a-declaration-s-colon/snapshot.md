## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] comment[3,10|5,8|3,5]/* colon[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="b" name[2,3] value[11,12]
      value: Ident[11,12] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  b/* c */: d;
}

```

## prints {"mode":"minify"}: code

```
a{b:d}
```

## prints {"mode":"copy"}: code

```
a{b/* c */:d}
```
