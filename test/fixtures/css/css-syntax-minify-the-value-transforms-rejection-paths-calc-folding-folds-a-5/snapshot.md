## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] number[15,17]integer delim[17,18] number[18,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="z-index" name[2,9] value[10,20]
      value: Function[10,20] name="calc" name[10,14]
        value[0]: Number[15,17] value=10 integer value[15,17]
        value[1]: Delim[17,18] value="/"
        value[2]: Number[18,19] value=4 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: calc(10 / 4);
}

```

## prints {"mode":"minify"}: code

```
a{z-index:calc(2.5)}
```

## prints {"mode":"copy"}: code

```
a{z-index:calc(10/4)}
```
