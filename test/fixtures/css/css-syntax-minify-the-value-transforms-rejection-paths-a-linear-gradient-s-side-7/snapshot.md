## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] comma[35,36] ident[36,39] comma[39,40] function[40,45|40,44] percentage[45,48|45,47]integer right-parenthesis[48,49] comma[49,50] ident[50,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="background" name[2,12] value[13,55]
      value: Function[13,55] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Comma[35,36] value=","
        value[4]: Ident[36,39] value="red"
        value[5]: Comma[39,40] value=","
        value[6]: Function[40,49] name="calc" name[40,44]
          value: Percentage[45,48] value=30 integer value[45,47]
        value[7]: Comma[49,50] value=","
        value[8]: Ident[50,54] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, red, calc(30%), blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0deg,red,30%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top,red,calc(30%),blue)}
```
