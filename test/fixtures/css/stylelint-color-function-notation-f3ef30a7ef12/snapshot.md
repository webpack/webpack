## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] comma[20,21] whitespace[21,22] number[22,24]number right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] whitespace[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="color" name[4,9] value[11,25]
      value: Function[11,25] name="rgb" name[11,14]
        value[0]: Ident[15,20] value="white"
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Number[22,24] value=0.5 value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(white, 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(#fff,.5)}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(white, .5); }

```
