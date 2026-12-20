## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,20|9,19] dimension[20,25|20,21|21,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="filter" name[2,8] value[9,26]
      value: Function[9,26] name="hue-rotate" name[9,19]
        value: Dimension[20,25] name="turn" value=0 integer name[21,25] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: hue-rotate(0turn);
}

```

## prints {"mode":"minify"}: code

```
a{filter:hue-rotate()}
```

## prints {"mode":"copy"}: code

```
a{filter:hue-rotate(0turn)}
```
