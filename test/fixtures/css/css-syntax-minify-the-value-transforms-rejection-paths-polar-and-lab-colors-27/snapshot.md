## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,11|8,10]integer whitespace[11,12] number[12,14]integer whitespace[14,15] number[15,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="x" name[2,3] value[4,17]
      value: Function[4,17] name="lab" name[4,7]
        value[0]: Percentage[8,11] value=20 integer value[8,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Number[12,14] value=40 integer value[12,14]
        value[3]: Whitespace[14,15] value=" "
        value[4]: Number[15,16] value=0 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: lab(20% 40 0);
}

```

## prints {"mode":"minify"}: code

```
a{x:lab(20% 40 0)}
```

## prints {"mode":"copy"}: code

```
a{x:lab(20% 40 0)}
```
