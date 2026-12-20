## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[5,6]:eof-in-escape ident[4,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="b" name[2,3] value[4,6]
      value: Ident[4,6] value="c�"
```

## parses: errors

```
error[5,6]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b: c�;
}

```

## prints {"mode":"minify"}: code

```
a{b:c�}
```

## prints {"mode":"copy"}: code

```
a{b:c\
```
