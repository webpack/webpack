## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,31] colon[31,32] whitespace[32,33] ident[33,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,38] name="background-size" name[16,31] value[33,38]
      value: Ident[33,38] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  background-size: cover;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;background-size:cover}
```

## prints {"mode":"copy"}: code

```
a { color: red; background-size: cover; }
```
