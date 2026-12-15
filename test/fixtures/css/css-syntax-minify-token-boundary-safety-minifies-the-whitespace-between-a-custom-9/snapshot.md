## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] url[6,12|10,11] whitespace[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--x" name[2,5] value[6,14]
      value[0]: Url[6,12] value="a" value[10,11]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,14] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: url(a) b;
}

```

## prints {"mode":"minify"}: code

```
a{--x:url(a)b}
```

## prints {"mode":"copy"}: code

```
a{--x:url(a) b}
```
