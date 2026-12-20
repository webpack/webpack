## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,25] block[13,25]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,24] name="color" name[14,19] value[20,24]
      value: Ident[20,24] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
a{color:red}a{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red}a{color:blue}
```
