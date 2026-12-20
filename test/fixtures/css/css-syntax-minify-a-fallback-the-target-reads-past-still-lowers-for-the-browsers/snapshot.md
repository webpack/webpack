## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,26] block[14,26]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="b"
      declarations: Declaration[15,25] name="color" name[15,20] value[21,25]
        value: Ident[21,25] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  .b {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;.b{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","op_mini all"]}}: code

```
a{color:red}a .b{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red;.b{color:blue}}
```
