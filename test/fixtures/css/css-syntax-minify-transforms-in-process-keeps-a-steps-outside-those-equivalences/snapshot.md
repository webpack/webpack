## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,35|29,34] number[35,36]integer comma[36,37] ident[37,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="transition-timing-function" name[2,28] value[29,47]
      value: Function[29,47] name="steps" name[29,34]
        value[0]: Number[35,36] value=2 integer value[35,36]
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,46] value="jump-both"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: steps(2, jump-both);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:steps(2,jump-both)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:steps(2,jump-both)}
```
