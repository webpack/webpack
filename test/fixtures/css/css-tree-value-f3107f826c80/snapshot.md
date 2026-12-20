## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,7]number delim[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value[0]: Number[4,7] value=1.2 value[4,7]
      value[1]: Delim[7,8] value="."
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1.2.;
}

```

## prints {"mode":"minify"}: code

```
a{p:1.2.}
```

## prints {"mode":"copy"}: code

```
a{p:1.2.}
```
