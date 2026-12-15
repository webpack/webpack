## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer whitespace[9,10] percentage[10,12|10,11]integer whitespace[12,13] percentage[13,17|13,16]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="hwb" name[4,7]
        value[0]: Number[8,9] value=0 integer value[8,9]
        value[1]: Whitespace[9,10] value=" "
        value[2]: Percentage[10,12] value=0 integer value[10,11]
        value[3]: Whitespace[12,13] value=" "
        value[4]: Percentage[13,17] value=100 integer value[13,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hwb(0 0% 100%);
}

```

## prints {"mode":"minify"}: code

```
a{x:#000}
```

## prints {"mode":"copy"}: code

```
a{x:hwb(0 0% 100%)}
```
