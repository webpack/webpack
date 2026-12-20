## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] ident[10,14] right-curly-bracket[14,15] delim[15,16] ident[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,32] colon[32,33] ident[33,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,14] name="border" name[3,9] value[10,14]
      value: Ident[10,14] value="none"
  rules[1]: QualifiedRule[15,39] block[19,39]
    prelude[0]: Delim[15,16] value="."
    prelude[1]: Ident[16,17] value="a"
    prelude[2]: Delim[17,18] value="."
    prelude[3]: Ident[18,19] value="b"
    declarations: Declaration[20,38] name="border-style" name[20,32] value[33,38]
      value: Ident[33,38] value="solid"
```

## prints {"mode":"beautify"}: code

```
.a {
  border: none;
}
.a.b {
  border-style: solid;
}

```

## prints {"mode":"minify"}: code

```
.a{border:none}.a.b{border-style:solid}
```

## prints {"mode":"copy"}: code

```
.a{border:none}.a.b{border-style:solid}
```
