## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,27] whitespace[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer whitespace[31,32] number[32,33]integer right-parenthesis[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,34]
      value: Function[11,34] name="color" name[11,16]
        value[0]: Ident[17,27] value="display-p3"
        value[1]: Whitespace[27,28] value=" "
        value[2]: Number[28,29] value=0 integer value[28,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=0 integer value[30,31]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(display-p3 0 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: color(display-p3 0 0 0) }
```
