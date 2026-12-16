## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,21] whitespace[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer whitespace[25,26] number[26,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="color" name[8,13]
        value[0]: Ident[14,21] value="rec2020"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,23] value=0 integer value[22,23]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=0 integer value[24,25]
        value[5]: Whitespace[25,26] value=" "
        value[6]: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(rec2020 0 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(rec2020 0 0 0)}
```

## prints {"mode":"copy"}: code

```
a{color:color(rec2020 0 0 0)}
```
