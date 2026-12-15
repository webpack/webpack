## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,7]integer delim[7,8] delim[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Ident[4,5] value="U"
      value[1]: Number[5,7] value=4 integer value[5,7]
      value[2]: Delim[7,8] value="?"
      value[3]: Delim[8,9] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+4??;
}

```

## prints {"mode":"minify"}: code

```
a{p:U 4??}
```

## prints {"mode":"copy"}: code

```
a{p:U+4??}
```
