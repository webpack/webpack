## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="a"
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a {
  top;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top}
```

## prints {"mode":"copy"}: code

```
a{color:red}a{top}
```
