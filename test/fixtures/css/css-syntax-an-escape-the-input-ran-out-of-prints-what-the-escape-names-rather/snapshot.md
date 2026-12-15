## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] error[10,11]:eof-in-escape ident[8,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="re�"
```

## parses: errors

```
error[10,11]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  color: re�;
}

```

## prints {"mode":"minify"}: code

```
a{color:re�}
```

## prints {"mode":"copy"}: code

```
a{color:re\
```
