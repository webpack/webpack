## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] right-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[8,20] block[9,20]
    prelude: Ident[8,9] value="b"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## parses: errors

```
warning[7,8]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  foo\ ;
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{foo\ }b{color:red}
```

## prints {"mode":"copy"}: code

```
a{foo\ }b{color:red}
```
