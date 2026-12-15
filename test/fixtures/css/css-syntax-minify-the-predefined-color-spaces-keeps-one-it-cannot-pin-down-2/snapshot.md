## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,24] whitespace[24,25] number[25,26]integer whitespace[26,27] number[27,28]integer whitespace[28,29] number[29,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="color" name[2,7] value[8,31]
      value: Function[8,31] name="color" name[8,13]
        value[0]: Ident[14,24] value="display-p3"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,26] value=1 integer value[25,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,28] value=0 integer value[27,28]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(display-p3 1 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(display-p3 1 0 0)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 110"]}}: code

```
a{color:red;color:color(display-p3 1 0 0)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 111"]}}: code

```
a{color:color(display-p3 1 0 0)}
```

## prints {"mode":"copy"}: code

```
a{color:color(display-p3 1 0 0)}
```
