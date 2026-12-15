## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] whitespace[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[13,26] block[14,26]
    prelude: Ident[13,14] value="b"
    declarations: Declaration[15,25] name="color" name[15,20] value[21,25]
      value: Ident[21,25] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{color:blue}
```

## prints {"mode":"copy"}: code

```
"a{color:red}\rb{color:blue}"
```
