## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,14|9,13] dimension[14,18|14,15|15,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="filter" name[2,8] value[9,19]
      value: Function[9,19] name="blur" name[9,13]
        value: Dimension[14,18] name="deg" value=0 integer name[15,18] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: blur(0deg);
}

```

## prints {"mode":"minify"}: code

```
a{filter:blur(0deg)}
```

## prints {"mode":"copy"}: code

```
a{filter:blur(0deg)}
```
