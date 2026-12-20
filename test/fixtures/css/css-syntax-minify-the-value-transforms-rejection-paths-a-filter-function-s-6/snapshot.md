## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,20|9,19] dimension[20,24|20,21|21,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="filter" name[2,8] value[9,25]
      value: Function[9,25] name="hue-rotate" name[9,19]
        value: Dimension[20,24] name="deg" value=0 integer name[21,24] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: hue-rotate(0deg);
}

```

## prints {"mode":"minify"}: code

```
a{filter:hue-rotate()}
```

## prints {"mode":"copy"}: code

```
a{filter:hue-rotate(0deg)}
```
