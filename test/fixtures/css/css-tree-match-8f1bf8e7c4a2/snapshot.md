## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,10|8,9]integer whitespace[10,11] percentage[11,13|11,12]integer whitespace[13,14] percentage[14,16|14,15]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="rgb" name[4,7]
        value[0]: Percentage[8,10] value=1 integer value[8,9]
        value[1]: Whitespace[10,11] value=" "
        value[2]: Percentage[11,13] value=2 integer value[11,12]
        value[3]: Whitespace[13,14] value=" "
        value[4]: Percentage[14,16] value=3 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1% 2% 3%);
}

```

## prints {"mode":"minify"}: code

```
a{p:#030508}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1% 2% 3%)}
```
