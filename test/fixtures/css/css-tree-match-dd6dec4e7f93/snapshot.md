## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] delim[5,6] whitespace[6,7] number[7,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value[0]: Ident[4,5] value="n"
      value[1]: Delim[5,6] value="+"
      value[2]: Whitespace[6,7] value=" "
      value[3]: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
a {
  p: n+ 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:n+ 1}
```

## prints {"mode":"copy"}: code

```
a{p:n+ 1}
```
