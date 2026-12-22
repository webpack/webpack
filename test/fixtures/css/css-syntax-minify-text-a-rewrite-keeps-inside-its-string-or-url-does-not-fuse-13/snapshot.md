## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] ident[4,5] comma[5,6] delim[6,7] ident[7,8] whitespace[8,9] delim[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,21] block[10,21]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Delim[3,4] value="."
      prelude[2]: Ident[4,5] value="b"
      prelude[3]: Comma[5,6] value=","
      prelude[4]: Delim[6,7] value="."
      prelude[5]: Ident[7,8] value="c"
      prelude[6]: Whitespace[8,9] value=" "
      prelude[7]: Delim[9,10] value="&"
      declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
        value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  &.b,
  .c & {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&.b,.c &{color:red}}
```

## prints {"mode":"copy"}: code

```
a{&.b,.c &{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.c a,a.b{color:red}
```
