## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,8] whitespace[8,9] ident[9,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value[0]: Ident[4,8] value="left"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,15] value="length"
```

## prints {"mode":"beautify"}: code

```
a {
  p: left length;
}

```

## prints {"mode":"minify"}: code

```
a{p:left length}
```

## prints {"mode":"copy"}: code

```
a{p:left length}
```
