## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,32|20,31] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="background" name[4,14] value[16,32]
      value: Url[16,32] value="../file.jpg" value[20,31]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(../file.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(../file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(../file.jpg); }
```
