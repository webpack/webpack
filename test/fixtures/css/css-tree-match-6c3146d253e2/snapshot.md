## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,12]number right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Function[4,13] name="acos" name[4,8]
        value: Number[9,12] value=0.5 value[9,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: acos(0.5);
}

```

## prints {"mode":"minify"}: code

```
a{p:acos(.5)}
```

## prints {"mode":"copy"}: code

```
a{p:acos(0.5)}
```
