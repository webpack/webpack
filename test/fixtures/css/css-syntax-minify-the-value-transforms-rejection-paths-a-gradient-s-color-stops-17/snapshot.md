## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] percentage[33,35|33,34]integer comma[35,36] ident[36,40] whitespace[40,41] percentage[41,44|41,43]integer comma[44,45] ident[45,50] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,51] name="background" name[2,12] value[13,51]
      value: Function[13,51] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,35] value=0 integer value[33,34]
        value[3]: Comma[35,36] value=","
        value[4]: Ident[36,40] value="blue"
        value[5]: Whitespace[40,41] value=" "
        value[6]: Percentage[41,44] value=50 integer value[41,43]
        value[7]: Comma[44,45] value=","
        value[8]: Ident[45,50] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 0%, blue 50%, green);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0%,blue 50%,green)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 0%,blue 50%,green)}
```
