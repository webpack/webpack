## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] whitespace[12,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[14,27] block[15,27]
    prelude: Ident[14,15] value="b"
    declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
      value: Ident[22,26] value="blue"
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
"a{color:red}\r\nb{color:blue}"
```
