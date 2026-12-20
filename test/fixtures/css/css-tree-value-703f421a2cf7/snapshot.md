## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] dimension[5,10|5,7|7,10]integer delim[10,11] delim[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Ident[4,5] value="u"
      value[1]: Dimension[5,10] name="f00" value=0 integer name[7,10] value[5,7]
      value[2]: Delim[10,11] value="?"
      value[3]: Delim[11,12] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+0f00??;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 0f00??}
```

## prints {"mode":"copy"}: code

```
a{p:u+0f00??}
```
