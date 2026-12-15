## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,29|26,28] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="background-image" name[4,20] value[22,29]
      value: Url[22,29] value="#a" value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(#a);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(#a)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(#a); }
```
