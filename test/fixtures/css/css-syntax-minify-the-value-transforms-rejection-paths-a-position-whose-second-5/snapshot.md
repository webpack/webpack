## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] ident[20,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="mask-position" name[2,15] value[16,26]
      value[0]: Dimension[16,19] name="em" value=3 integer name[17,19] value[16,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,26] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  mask-position: 3em center;
}

```

## prints {"mode":"minify"}: code

```
a{mask-position:3em}
```

## prints {"mode":"copy"}: code

```
a{mask-position:3em center}
```
