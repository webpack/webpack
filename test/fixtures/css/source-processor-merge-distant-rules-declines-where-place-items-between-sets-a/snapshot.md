## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] ident[15,20] right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,35] colon[35,36] ident[36,42] right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,57] colon[57,58] ident[58,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules[0]: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,20] name="align-items" name[3,14] value[15,20]
      value: Ident[15,20] value="start"
  rules[1]: QualifiedRule[21,43] block[23,43]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    declarations: Declaration[24,42] name="place-items" name[24,35] value[36,42]
      value: Ident[36,42] value="center"
  rules[2]: QualifiedRule[43,64] block[45,64]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="c"
    declarations: Declaration[46,63] name="align-items" name[46,57] value[58,63]
      value: Ident[58,63] value="start"
```

## prints {"mode":"beautify"}: code

```
.a {
  align-items: start;
}
.b {
  place-items: center;
}
.c {
  align-items: start;
}

```

## prints {"mode":"minify"}: code

```
.a{align-items:start}.b{place-items:center}.c{align-items:start}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{align-items:start}.b{place-items:center}.c{align-items:start}
```

## prints {"mode":"copy"}: code

```
.a{align-items:start}.b{place-items:center}.c{align-items:start}
```
