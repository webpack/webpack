## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] number[15,17]number right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="opacity" name[2,9] value[10,18]
      value: Function[10,18] name="calc" name[10,14]
        value: Number[15,17] value=0.5 value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: calc(0.5);
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.5}
```

## prints {"mode":"copy"}: code

```
a{opacity:calc(.5)}
```
