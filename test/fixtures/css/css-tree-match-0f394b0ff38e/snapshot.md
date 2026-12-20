## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] ident[5,6] whitespace[6,7] number[7,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Delim[4,5] value="+"
      value[1]: Ident[5,6] value="n"
      value[2]: Whitespace[6,7] value=" "
      value[3]: Number[7,9] value=-1 integer value[7,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: +n -1;
}

```

## prints {"mode":"minify"}: code

```
a{p:+n -1}
```

## prints {"mode":"copy"}: code

```
a{p:+n -1}
```
