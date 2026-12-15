## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,12] whitespace[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="b" name[2,3] value[4,14]
      value[0]: Ident[4,12] value="�"
      value[1]: Whitespace[12,13] value="\t"
      value[2]: Ident[13,14] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: \123456
 c;
}

```

## prints {"mode":"minify"}: code

```
a{b:\123456  c}
```

## prints {"mode":"copy"}: code

```
a{b:\123456
	c}
```
