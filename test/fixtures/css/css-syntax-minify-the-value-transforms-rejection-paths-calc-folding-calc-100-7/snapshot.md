## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] percentage[9,13|9,12]integer delim[13,14] number[14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="x" name[2,3] value[4,16]
      value: Function[4,16] name="calc" name[4,8]
        value[0]: Percentage[9,13] value=100 integer value[9,12]
        value[1]: Delim[13,14] value="/"
        value[2]: Number[14,15] value=7 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(100% / 7);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(100%/7)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(100%/7)}
```
