## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,34] comma[34,35] ident[35,40] whitespace[40,41] percentage[41,44|41,43]integer right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="background" name[2,12] value[13,45]
      value: Function[13,45] name="linear-gradient" name[13,28]
        value[0]: Ident[29,34] value="black"
        value[1]: Comma[34,35] value=","
        value[2]: Ident[35,40] value="white"
        value[3]: Whitespace[40,41] value=" "
        value[4]: Percentage[41,44] value=50 integer value[41,43]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(black, white 50%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(#000,#fff 50%)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(black,white 50%)}
```
