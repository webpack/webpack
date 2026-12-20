## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="filter" name[2,8] value[9,18]
      value: Function[9,18] name="blur" name[9,13]
        value: Dimension[14,17] name="px" value=2 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: blur(2px);
}

```

## prints {"mode":"minify"}: code

```
a{filter:blur(2px)}
```

## prints {"mode":"copy"}: code

```
a{filter:blur(2px)}
```
