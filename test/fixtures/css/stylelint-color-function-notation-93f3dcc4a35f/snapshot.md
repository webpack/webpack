## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,18]integer comma[18,19] whitespace[19,20] percentage[20,23|20,22]integer comma[23,24] whitespace[24,25] percentage[25,28|25,27]integer right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="HSL" name[11,14]
        value[0]: Number[15,18] value=270 integer value[15,18]
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Percentage[20,23] value=60 integer value[20,22]
        value[4]: Comma[23,24] value=","
        value[5]: Whitespace[24,25] value=" "
        value[6]: Percentage[25,28] value=70 integer value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(270, 60%, 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(270,60%,70%)}
```

## prints {"mode":"copy"}: code

```
a { color: HSL(270, 60%, 70%) }
```
