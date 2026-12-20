## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] comma[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] ident[45,61] colon[61,62] function[62,78|62,77] ident[78,81] comma[81,82] ident[82,86] comma[86,87] right-parenthesis[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: QualifiedRule[0,89] block[1,89]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,44] name="background-image" name[2,18] value[19,44]
      value: Function[19,44] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Comma[38,39] value=","
        value[2]: Ident[39,43] value="blue"
    declarations[1]: Declaration[45,88] name="background-image" name[45,61] value[62,88]
      value: Function[62,88] name="linear-gradient" name[62,77]
        value[0]: Ident[78,81] value="red"
        value[1]: Comma[81,82] value=","
        value[2]: Ident[82,86] value="blue"
        value[3]: Comma[86,87] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red, blue);
  background-image: linear-gradient(red, blue,);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,blue,)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,blue,)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,blue,)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red,blue,)}
```
