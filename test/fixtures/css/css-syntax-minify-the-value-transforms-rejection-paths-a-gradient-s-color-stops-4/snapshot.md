## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] percentage[33,35|33,34]integer comma[35,36] ident[36,39] whitespace[39,40] percentage[40,43|40,42]integer comma[43,44] ident[44,48] right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="background" name[2,12] value[13,49]
      value: Function[13,49] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,35] value=0 integer value[33,34]
        value[3]: Comma[35,36] value=","
        value[4]: Ident[36,39] value="red"
        value[5]: Whitespace[39,40] value=" "
        value[6]: Percentage[40,43] value=50 integer value[40,42]
        value[7]: Comma[43,44] value=","
        value[8]: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 0%, red 50%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0% 50%,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{background:linear-gradient(red 0%,red 50%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 0%,red 50%,blue)}
```
