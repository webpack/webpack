## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] ident[13,18] right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="width" name[2,7] value[8,19]
      value: Function[8,19] name="calc" name[8,12]
        value: Ident[13,18] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(black);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(black)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(black)}
```
