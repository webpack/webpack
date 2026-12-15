## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] dimension[14,17|14,15|15,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="width" name[2,7] value[8,18]
      value: Function[8,18] name="1x" name[8,13]
        value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  width: \31 x(1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:\31x(1px)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{width:\31x(1px)}
```

## prints {"mode":"copy"}: code

```
a{width:\31 x(1px)}
```
