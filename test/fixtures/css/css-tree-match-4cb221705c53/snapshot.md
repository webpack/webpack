## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,10]integer delim[10,11] number[11,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,10] value=25 integer value[5,10]
      value[2]: Delim[10,11] value="-"
      value[3]: Number[11,16] value=26 integer value[11,16]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+0025/**/-+0026;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 25/**/-/**/26}
```

## prints {"mode":"copy"}: code

```
a{p:u+0025-+0026}
```
