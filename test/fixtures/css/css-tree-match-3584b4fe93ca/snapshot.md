## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer whitespace[9,10] number[10,11]integer whitespace[11,12] number[12,13]integer right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Function[4,14] name="rgb" name[4,7]
        value[0]: Number[8,9] value=1 integer value[8,9]
        value[1]: Whitespace[9,10] value=" "
        value[2]: Number[10,11] value=2 integer value[10,11]
        value[3]: Whitespace[11,12] value=" "
        value[4]: Number[12,13] value=3 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1 2 3);
}

```

## prints {"mode":"minify"}: code

```
a{p:#010203}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1 2 3)}
```
