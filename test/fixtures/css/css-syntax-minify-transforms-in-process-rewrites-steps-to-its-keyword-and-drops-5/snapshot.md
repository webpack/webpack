## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,35|29,34] number[35,36]integer comma[36,37] ident[37,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="transition-timing-function" name[2,28] value[29,46]
      value: Function[29,46] name="steps" name[29,34]
        value[0]: Number[35,36] value=3 integer value[35,36]
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,45] value="jump-end"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: steps(3, jump-end);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:steps(3)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:steps(3,jump-end)}
```
