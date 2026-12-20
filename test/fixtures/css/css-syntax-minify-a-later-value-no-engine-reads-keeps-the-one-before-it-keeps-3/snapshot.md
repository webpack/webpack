## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] comma[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] ident[45,61] colon[61,62] function[62,78|62,77] ident[78,80] whitespace[80,81] ident[81,86] comma[86,87] ident[87,90] right-parenthesis[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[0,92] block[1,92]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,44] name="background-image" name[2,18] value[19,44]
      value: Function[19,44] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Comma[38,39] value=","
        value[2]: Ident[39,43] value="blue"
    declarations[1]: Declaration[45,91] name="background-image" name[45,61] value[62,91]
      value: Function[62,91] name="linear-gradient" name[62,77]
        value[0]: Ident[78,80] value="to"
        value[1]: Whitespace[80,81] value=" "
        value[2]: Ident[81,86] value="right"
        value[3]: Comma[86,87] value=","
        value[4]: Ident[87,90] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red, blue);
  background-image: linear-gradient(to right, red);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(90deg,red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(90deg,red)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(90deg,red)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(to right,red)}
```
