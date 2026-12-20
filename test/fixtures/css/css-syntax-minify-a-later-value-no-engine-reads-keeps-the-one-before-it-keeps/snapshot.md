## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] comma[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] ident[45,61] colon[61,62] function[62,78|62,77] ident[78,81] whitespace[81,82] ident[82,84] comma[84,85] ident[85,89] right-parenthesis[89,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules: QualifiedRule[0,91] block[1,91]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,44] name="background-image" name[2,18] value[19,44]
      value: Function[19,44] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Comma[38,39] value=","
        value[2]: Ident[39,43] value="blue"
    declarations[1]: Declaration[45,90] name="background-image" name[45,61] value[62,90]
      value: Function[62,90] name="linear-gradient" name[62,77]
        value[0]: Ident[78,81] value="red"
        value[1]: Whitespace[81,82] value=" "
        value[2]: Ident[82,84] value="to"
        value[3]: Comma[84,85] value=","
        value[4]: Ident[85,89] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red, blue);
  background-image: linear-gradient(red to, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red to,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red to,blue)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red to,blue)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red to,blue)}
```
