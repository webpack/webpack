## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] url[20,31|24,30] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="background-url" name[4,18] value[20,31]
      value: Url[20,31] value="10vmin" value[24,30]
```

## prints {"mode":"beautify"}: code

```
a {
  background-url: url(10vmin);
}

```

## prints {"mode":"minify"}: code

```
a{background-url:url(10vmin)}
```

## prints {"mode":"copy"}: code

```
a { background-url: uRl(10vmin); }
```
