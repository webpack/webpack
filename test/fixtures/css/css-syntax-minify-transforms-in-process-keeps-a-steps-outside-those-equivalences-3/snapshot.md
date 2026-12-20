## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,35|29,34] number[35,36]integer right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="transition-timing-function" name[2,28] value[29,37]
      value: Function[29,37] name="steps" name[29,34]
        value: Number[35,36] value=2 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: steps(2);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:steps(2)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:steps(2)}
```
