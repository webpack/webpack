## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,11|8,10]integer whitespace[11,12] number[12,14]integer right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="x" name[2,3] value[4,15]
      value: Function[4,15] name="lab" name[4,7]
        value[0]: Percentage[8,11] value=50 integer value[8,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Number[12,14] value=40 integer value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  x: lab(50% 40);
}

```

## prints {"mode":"minify"}: code

```
a{x:lab(50% 40)}
```

## prints {"mode":"copy"}: code

```
a{x:lab(50% 40)}
```
