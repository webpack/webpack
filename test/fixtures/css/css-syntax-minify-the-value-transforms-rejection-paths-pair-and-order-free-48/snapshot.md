## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="text-emphasis-style" name[2,21] value[22,25]
      value: String[22,25] value="x" value[23,24]
    declarations[1]: Declaration[26,49] name="text-emphasis-color" name[26,45] value[46,49]
      value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-emphasis-style: "x";
  text-emphasis-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{text-emphasis:"x"red}
```

## prints {"mode":"copy"}: code

```
a{text-emphasis-style:"x";text-emphasis-color:red}
```
