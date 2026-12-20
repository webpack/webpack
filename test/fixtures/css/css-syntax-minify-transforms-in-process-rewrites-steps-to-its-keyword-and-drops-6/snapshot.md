## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,35|29,34] number[35,36]integer comma[36,37] ident[37,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="transition-timing-function" name[2,28] value[29,43]
      value: Function[29,43] name="steps" name[29,34]
        value[0]: Number[35,36] value=2 integer value[35,36]
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,42] value="start"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: steps(2, start);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:steps(2,start)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:steps(2,start)}
```
