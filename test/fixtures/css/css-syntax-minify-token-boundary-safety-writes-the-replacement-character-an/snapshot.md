## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] error[9,10]:eof-in-escape ident[6,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="--x" name[2,5] value[6,10]
      value: Ident[6,10] value="foo�"
```

## parses: errors

```
error[9,10]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo�;
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo�}
```

## prints {"mode":"copy"}: code

```
a{--x:foo\
```
