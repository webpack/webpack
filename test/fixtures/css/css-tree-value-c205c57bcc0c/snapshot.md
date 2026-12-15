## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,10]integer number[10,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value[0]: Ident[4,5] value="U"
      value[1]: Number[5,10] value=1234 integer value[5,10]
      value[2]: Number[10,15] value=-2345 integer value[10,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+1234-2345;
}

```

## prints {"mode":"minify"}: code

```
a{p:U 1234-2345}
```

## prints {"mode":"copy"}: code

```
a{p:U+1234-2345}
```
