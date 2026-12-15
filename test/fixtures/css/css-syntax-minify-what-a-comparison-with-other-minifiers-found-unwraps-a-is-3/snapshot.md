## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,8] colon[8,9] ident[9,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[15,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="hover"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Ident[9,15] value="before"
    declarations: Declaration[16,19] name="x" name[16,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
.a:hover:before {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:hover:before{x:1}
```

## prints {"mode":"copy"}: code

```
.a:hover:before{x:1}
```
