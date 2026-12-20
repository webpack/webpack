## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] dimension[29,35|29,32|32,35]integer comma[35,36] ident[36,39] whitespace[39,40] number[40,41]integer whitespace[41,42] percentage[42,45|42,44]integer comma[45,46] ident[46,50] whitespace[50,51] percentage[51,54|51,53]integer whitespace[54,55] percentage[55,58|55,57]integer right-parenthesis[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,59] name="background" name[2,12] value[13,59]
      value: Function[13,59] name="linear-gradient" name[13,28]
        value[0]: Dimension[29,35] name="deg" value=180 integer name[32,35] value[29,32]
        value[1]: Comma[35,36] value=","
        value[2]: Ident[36,39] value="red"
        value[3]: Whitespace[39,40] value=" "
        value[4]: Number[40,41] value=0 integer value[40,41]
        value[5]: Whitespace[41,42] value=" "
        value[6]: Percentage[42,45] value=10 integer value[42,44]
        value[7]: Comma[45,46] value=","
        value[8]: Ident[46,50] value="blue"
        value[9]: Whitespace[50,51] value=" "
        value[10]: Percentage[51,54] value=10 integer value[51,53]
        value[11]: Whitespace[54,55] value=" "
        value[12]: Percentage[55,58] value=20 integer value[55,57]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(180deg, red 0 10%, blue 10% 20%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0 10%,blue 10% 20%)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{background:linear-gradient(red 0,red 10%,blue 10%,blue 20%)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(180deg,red 0 10%,blue 10% 20%)}
```
