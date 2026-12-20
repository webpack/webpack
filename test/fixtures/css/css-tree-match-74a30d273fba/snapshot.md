## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Ident[4,5] value="n"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Delim[6,7] value="-"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: n - 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:n - 1}
```

## prints {"mode":"copy"}: code

```
a{p:n - 1}
```
