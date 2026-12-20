## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] dimension[19,25|19,22|22,25]number right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="transform" name[2,11] value[12,26]
      value: Function[12,26] name="rotate" name[12,18]
        value: Dimension[19,25] name="deg" value=10 name[22,25] value[19,22]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(1e1deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(10deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate(1e1deg)}
```
