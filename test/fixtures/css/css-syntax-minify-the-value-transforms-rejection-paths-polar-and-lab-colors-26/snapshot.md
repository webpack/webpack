## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,11]integer whitespace[11,12] percentage[12,14|12,13]integer whitespace[14,15] percentage[15,17|15,16]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="hwb" name[4,7]
        value[0]: Number[8,11] value=194 integer value[8,11]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Percentage[12,14] value=0 integer value[12,13]
        value[3]: Whitespace[14,15] value=" "
        value[4]: Percentage[15,17] value=0 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hwb(194 0% 0%);
}

```

## prints {"mode":"minify"}: code

```
a{x:hwb(194 0% 0%)}
```

## prints {"mode":"copy"}: code

```
a{x:hwb(194 0% 0%)}
```
