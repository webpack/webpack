## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] number[15,18]number right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="z-index" name[2,9] value[10,19]
      value: Function[10,19] name="calc" name[10,14]
        value: Number[15,18] value=1.5 value[15,18]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: calc(1.5);
}

```

## prints {"mode":"minify"}: code

```
a{z-index:calc(1.5)}
```

## prints {"mode":"copy"}: code

```
a{z-index:calc(1.5)}
```
