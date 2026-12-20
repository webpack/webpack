## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,14|12,13]integer whitespace[14,15] percentage[15,17|15,16]integer whitespace[17,18] number[18,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="color" name[2,7] value[8,21]
      value: Function[8,21] name="lch" name[8,11]
        value[0]: Percentage[12,14] value=1 integer value[12,13]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Percentage[15,17] value=5 integer value[15,16]
        value[3]: Whitespace[17,18] value=" "
        value[4]: Number[18,20] value=30 integer value[18,20]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(1% 5% 30);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(1% 5% 30)}
```

## prints {"mode":"copy"}: code

```
a{color:lch(1% 5% 30)}
```
