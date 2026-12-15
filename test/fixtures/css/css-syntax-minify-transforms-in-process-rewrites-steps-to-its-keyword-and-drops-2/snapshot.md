## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,35|29,34] number[35,36]integer comma[36,37] ident[37,47] right-parenthesis[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="transition-timing-function" name[2,28] value[29,48]
      value: Function[29,48] name="steps" name[29,34]
        value[0]: Number[35,36] value=1 integer value[35,36]
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,47] value="jump-start"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: steps(1, jump-start);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:step-start}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:steps(1,jump-start)}
```
