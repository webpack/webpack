## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,25] name="var" name[17,20]
          value: Ident[21,24] value="--x"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Ident[26,27] value="r"
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="g"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Ident[30,31] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from var(--x) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from var(--x) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from var(--x) r g b)}
```
