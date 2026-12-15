## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] comma[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] ident[45,61] colon[61,62] function[62,78|62,77] ident[78,81] comma[81,82] ident[82,84] whitespace[84,85] ident[85,90] comma[90,91] ident[91,95] right-parenthesis[95,96] right-curly-bracket[96,97] end=97
```

## parses: tree

```
Stylesheet[0,97]
  rules: QualifiedRule[0,97] block[1,97]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,44] name="background-image" name[2,18] value[19,44]
      value: Function[19,44] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Comma[38,39] value=","
        value[2]: Ident[39,43] value="blue"
    declarations[1]: Declaration[45,96] name="background-image" name[45,61] value[62,96]
      value: Function[62,96] name="linear-gradient" name[62,77]
        value[0]: Ident[78,81] value="red"
        value[1]: Comma[81,82] value=","
        value[2]: Ident[82,84] value="to"
        value[3]: Whitespace[84,85] value=" "
        value[4]: Ident[85,90] value="right"
        value[5]: Comma[90,91] value=","
        value[6]: Ident[91,95] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red, blue);
  background-image: linear-gradient(red, to right, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,to right,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,to right,blue)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,to right,blue)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,to right,blue)}
```
