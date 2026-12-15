## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,38] comma[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] ident[45,61] colon[61,62] function[62,78|62,77] ident[78,89] whitespace[89,90] ident[90,102] comma[102,103] ident[103,107] right-parenthesis[107,108] right-curly-bracket[108,109] end=109
```

## parses: tree

```
Stylesheet[0,109]
  rules: QualifiedRule[0,109] block[1,109]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,44] name="background-image" name[2,18] value[19,44]
      value: Function[19,44] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="red"
        value[1]: Comma[38,39] value=","
        value[2]: Ident[39,43] value="blue"
    declarations[1]: Declaration[45,108] name="background-image" name[45,61] value[62,108]
      value: Function[62,108] name="linear-gradient" name[62,77]
        value[0]: Ident[78,89] value="transparent"
        value[1]: Whitespace[89,90] value=" "
        value[2]: Ident[90,102] value="currentcolor"
        value[3]: Comma[102,103] value=","
        value[4]: Ident[103,107] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(red, blue);
  background-image: linear-gradient(transparent currentcolor, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(#0000 currentcolor,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(#0000 currentcolor,blue)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(#0000 currentcolor,blue)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(red,blue);background-image:linear-gradient(transparent currentcolor,blue)}
```
