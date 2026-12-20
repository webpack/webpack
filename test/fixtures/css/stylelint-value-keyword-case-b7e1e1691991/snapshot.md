## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] url[20,30|24,29] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="background-url" name[4,18] value[20,30]
      value: Url[20,30] value="BLOCK" value[24,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background-url: url(BLOCK);
}

```

## prints {"mode":"minify"}: code

```
a{background-url:url(BLOCK)}
```

## prints {"mode":"copy"}: code

```
a { background-url: uRl(BLOCK); }
```
