## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] percentage[10,14|10,13]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="opacity" name[2,9] value[10,14]
      value: Percentage[10,14] value=-50 integer value[10,13]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: -50%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:-.5}
```

## prints {"mode":"copy"}: code

```
a{opacity:-50%}
```
