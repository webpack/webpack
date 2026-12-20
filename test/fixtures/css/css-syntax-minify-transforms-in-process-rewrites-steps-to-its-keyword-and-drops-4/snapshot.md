## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,35|29,34] number[35,36]integer comma[36,37] ident[37,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="transition-timing-function" name[2,28] value[29,41]
      value: Function[29,41] name="steps" name[29,34]
        value[0]: Number[35,36] value=3 integer value[35,36]
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,40] value="end"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: steps(3, end);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:steps(3)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:steps(3,end)}
```
