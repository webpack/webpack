## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,11]integer right-parenthesis[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: Function[4,12] name="log" name[4,7]
        value: Number[8,11] value=100 integer value[8,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: log(100);
}

```

## prints {"mode":"minify"}: code

```
a{p:log(100)}
```

## prints {"mode":"copy"}: code

```
a{p:log(100)}
```
