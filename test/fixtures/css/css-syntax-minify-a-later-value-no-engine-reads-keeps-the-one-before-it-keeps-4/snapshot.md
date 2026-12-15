## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] comma[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] ident[45,61] colon[61,62] function[62,78|62,77] ident[78,81] whitespace[81,82] dimension[82,86|82,84|84,86]integer comma[86,87] ident[87,91] whitespace[91,92] dimension[92,96|92,93|93,96]integer right-parenthesis[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,98] block[1,98]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,44] name="background-image" name[2,18] value[19,44]
      value: Function[19,44] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Comma[38,39] value=","
        value[2]: Ident[39,43] value="blue"
    declarations[1]: Declaration[45,97] name="background-image" name[45,61] value[62,97]
      value: Function[62,97] name="linear-gradient" name[62,77]
        value[0]: Ident[78,81] value="red"
        value[1]: Whitespace[81,82] value=" "
        value[2]: Dimension[82,86] name="px" value=10 integer name[84,86] value[82,84]
        value[3]: Comma[86,87] value=","
        value[4]: Ident[87,91] value="blue"
        value[5]: Whitespace[91,92] value=" "
        value[6]: Dimension[92,96] name="foo" value=2 integer name[93,96] value[92,93]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red, blue);
  background-image: linear-gradient(red 10px, blue 2foo);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red 10px,blue 2foo)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red 10px,blue 2foo)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red 10px,blue 2foo)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(red 10px,blue 2foo)}
```
