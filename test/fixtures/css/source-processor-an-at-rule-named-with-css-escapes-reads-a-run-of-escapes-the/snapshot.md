## tokenizes: tokens

```
at-keyword[0,62|1,62] left-parenthesis[62,63] ident[63,64] right-parenthesis[64,65] left-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="mmmmmmmmmmmmmmmmmmmm" name[1,62] block[65,80]
    prelude: SimpleBlock[62,65] value="("
      value: Ident[63,64] value="x"
    rules: QualifiedRule[66,79] block[68,79]
      prelude[0]: Delim[66,67] value="."
      prelude[1]: Ident[67,68] value="a"
      declarations: Declaration[69,78] name="color" name[69,74] value[75,78]
        value: Ident[75,78] value="red"
```

## prints {"mode":"beautify"}: code

```
@\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d  (x) {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@mmmmmmmmmmmmmmmmmmmm (x){.a{color:red}}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d (x){.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d\6d (x){.a{color:red}}
```
