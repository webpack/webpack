## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,30|26,29] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="background-image" name[4,20] value[22,30]
      value: Url[22,30] value="red" value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(red);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(red)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(red); }
```
