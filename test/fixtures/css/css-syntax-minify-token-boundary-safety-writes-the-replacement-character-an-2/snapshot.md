## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] error[11,12]:eof-in-escape ident[8,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Ident[8,12] value="foo�"
```

## parses: errors

```
error[11,12]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  color: foo�;
}

```

## prints {"mode":"minify"}: code

```
a{color:foo�}
```

## prints {"mode":"copy"}: code

```
a{color:foo\
```
