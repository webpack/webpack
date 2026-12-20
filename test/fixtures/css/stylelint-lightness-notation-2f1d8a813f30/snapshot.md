## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] percentage[17,19|17,18]integer whitespace[19,20] percentage[20,25|20,24]integer whitespace[25,26] number[26,29]number right-parenthesis[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="oklab" name[11,16]
        value[0]: Percentage[17,19] value=5 integer value[17,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Percentage[20,25] value=-100 integer value[20,24]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Number[26,29] value=0.4 value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklab(5% -100% 0.4);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklab(5% -100% .4)}
```

## prints {"mode":"copy"}: code

```
a { color: oklab(5% -100% 0.4) }
```
