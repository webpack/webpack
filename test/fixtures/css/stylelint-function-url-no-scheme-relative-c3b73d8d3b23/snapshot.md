## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,31|20,30] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="background" name[4,14] value[16,31]
      value: Url[16,31] value="./file.jpg" value[20,30]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(./file.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(./file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(./file.jpg); }
```
