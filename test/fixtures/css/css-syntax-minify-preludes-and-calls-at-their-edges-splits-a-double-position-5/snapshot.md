## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] comma[35,36] ident[36,39] whitespace[39,40] number[40,41]integer whitespace[41,42] percentage[42,45|42,44]integer comma[45,46] ident[46,50] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,51] name="background" name[2,12] value[13,51]
      value: Function[13,51] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Comma[35,36] value=","
        value[4]: Ident[36,39] value="red"
        value[5]: Whitespace[39,40] value=" "
        value[6]: Number[40,41] value=0 integer value[40,41]
        value[7]: Whitespace[41,42] value=" "
        value[8]: Percentage[42,45] value=10 integer value[42,44]
        value[9]: Comma[45,46] value=","
        value[10]: Ident[46,50] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, red 0 10%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0deg,red 0 10%,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{background:linear-gradient(0deg,red 0,red 10%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top,red 0 10%,blue)}
```
