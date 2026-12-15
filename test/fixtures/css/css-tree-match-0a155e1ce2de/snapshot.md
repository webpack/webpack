## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,10|8,9]integer right-parenthesis[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value: Function[4,11] name="log" name[4,7]
        value: Percentage[8,10] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: log(1%);
}

```

## prints {"mode":"minify"}: code

```
a{p:log(1%)}
```

## prints {"mode":"copy"}: code

```
a{p:log(1%)}
```
