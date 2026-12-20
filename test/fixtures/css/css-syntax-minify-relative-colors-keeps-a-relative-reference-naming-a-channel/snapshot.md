## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] ident[21,22] whitespace[22,23] ident[23,24] right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="color" name[2,7] value[8,25]
      value: Function[8,25] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Ident[21,22] value="r"
        value[5]: Whitespace[22,23] value=" "
        value[6]: Ident[23,24] value="g"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red r g);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red r g)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red r g)}
```
