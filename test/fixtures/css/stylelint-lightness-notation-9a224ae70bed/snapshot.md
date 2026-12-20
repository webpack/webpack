## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,17]integer whitespace[17,18] number[18,21]number whitespace[21,22] number[22,25]integer right-parenthesis[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,26]
      value: Function[11,26] name="lab" name[11,14]
        value[0]: Number[15,17] value=70 integer value[15,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,21] value=0.1 value[18,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,25] value=241 integer value[22,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lab(70 0.1 241);
}

```

## prints {"mode":"minify"}: code

```
a{color:lab(70 .1 241)}
```

## prints {"mode":"copy"}: code

```
a { color: lab(70 0.1 241) }
```
