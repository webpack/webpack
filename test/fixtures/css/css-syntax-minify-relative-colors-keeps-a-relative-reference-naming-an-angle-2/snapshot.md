## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] dimension[21,25|21,22|22,25]integer whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="color" name[2,7] value[8,30]
      value: Function[8,30] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,25] name="deg" value=5 integer name[22,25] value[21,22]
        value[5]: Whitespace[25,26] value=" "
        value[6]: Ident[26,27] value="g"
        value[7]: Whitespace[27,28] value=" "
        value[8]: Ident[28,29] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red 5deg g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red 5deg g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red 5deg g b)}
```
