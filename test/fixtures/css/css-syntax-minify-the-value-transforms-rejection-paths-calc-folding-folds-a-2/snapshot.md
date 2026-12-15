## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,19|14,18] number[19,20]integer delim[20,21] number[21,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="line-height" name[2,13] value[14,23]
      value: Function[14,23] name="calc" name[14,18]
        value[0]: Number[19,20] value=4 integer value[19,20]
        value[1]: Delim[20,21] value="/"
        value[2]: Number[21,22] value=3 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: calc(4 / 3);
}

```

## prints {"mode":"minify"}: code

```
a{line-height:calc(4/3)}
```

## prints {"mode":"copy"}: code

```
a{line-height:calc(4/3)}
```
