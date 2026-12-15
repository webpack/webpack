## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,28|13,27] ident[28,32] whitespace[32,33] dimension[33,38|33,35|35,38]integer whitespace[38,39] ident[39,41] whitespace[41,42] percentage[42,45|42,44]integer comma[45,46] ident[46,49] comma[49,50] ident[50,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="background" name[2,12] value[13,55]
      value: Function[13,55] name="conic-gradient" name[13,27]
        value[0]: Ident[28,32] value="from"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Dimension[33,38] name="deg" value=90 integer name[35,38] value[33,35]
        value[3]: Whitespace[38,39] value=" "
        value[4]: Ident[39,41] value="at"
        value[5]: Whitespace[41,42] value=" "
        value[6]: Percentage[42,45] value=50 integer value[42,44]
        value[7]: Comma[45,46] value=","
        value[8]: Ident[46,49] value="red"
        value[9]: Comma[49,50] value=","
        value[10]: Ident[50,54] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: conic-gradient(from 90deg at 50%, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:conic-gradient(from 90deg,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:conic-gradient(from 90deg at 50%,red,blue)}
```
