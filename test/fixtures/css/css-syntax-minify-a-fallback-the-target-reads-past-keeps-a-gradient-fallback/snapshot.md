## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer comma[43,44] ident[44,48] right-parenthesis[48,49] semicolon[49,50] ident[50,66] colon[66,67] function[67,83|67,82] ident[83,86] whitespace[86,87] dimension[87,92|87,89|89,92]integer comma[92,93] ident[93,97] right-parenthesis[97,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[0,99] block[1,99]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,49] name="background-image" name[2,18] value[19,49]
      value: Function[19,49] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Whitespace[38,39] value=" "
        value[2]: Dimension[39,43] name="vh" value=10 integer name[41,43] value[39,41]
        value[3]: Comma[43,44] value=","
        value[4]: Ident[44,48] value="blue"
    declarations[1]: Declaration[50,98] name="background-image" name[50,66] value[67,98]
      value: Function[67,98] name="linear-gradient" name[67,82]
        value[0]: Ident[83,86] value="red"
        value[1]: Whitespace[86,87] value=" "
        value[2]: Dimension[87,92] name="dvh" value=10 integer name[89,92] value[87,89]
        value[3]: Comma[92,93] value=","
        value[4]: Ident[93,97] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red 10vh, blue);
  background-image: linear-gradient(red 10dvh, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red 10vh,blue);background-image:linear-gradient(red 10dvh,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 16"]}}: code

```
a{background-image:linear-gradient(red 10dvh,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{background-image:linear-gradient(red 10vh,blue);background-image:linear-gradient(red 10dvh,blue)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red 10vh,blue);background-image:linear-gradient(red 10dvh,blue)}
```
