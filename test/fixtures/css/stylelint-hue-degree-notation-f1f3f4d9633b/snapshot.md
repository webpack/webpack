## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,18]integer whitespace[18,19] percentage[19,21|19,20]integer whitespace[21,22] percentage[22,24|22,23]integer right-parenthesis[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="color" name[4,9] value[11,25]
      value: Function[11,25] name="hwb" name[11,14]
        value[0]: Number[15,18] value=180 integer value[15,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Percentage[19,21] value=0 integer value[19,20]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Percentage[22,24] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hwb(180 0% 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0ff}
```

## prints {"mode":"copy"}: code

```
a { color: hwb(180 0% 0%) }
```
