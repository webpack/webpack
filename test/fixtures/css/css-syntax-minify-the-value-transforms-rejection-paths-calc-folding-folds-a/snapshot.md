## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] number[15,16]integer delim[16,17] number[17,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="opacity" name[2,9] value[10,19]
      value: Function[10,19] name="calc" name[10,14]
        value[0]: Number[15,16] value=1 integer value[15,16]
        value[1]: Delim[16,17] value="/"
        value[2]: Number[17,18] value=3 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: calc(1 / 3);
}

```

## prints {"mode":"minify"}: code

```
a{opacity:calc(1/3)}
```

## prints {"mode":"copy"}: code

```
a{opacity:calc(1/3)}
```
