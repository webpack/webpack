## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] left-square-bracket[6,7] ident[7,13] delim[13,14] string[14,22|15,21] right-square-bracket[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,24] name="not" name[2,5]
      value: SimpleBlock[6,23] value="["
        value[0]: Ident[7,13] value="data-x"
        value[1]: Delim[13,14] value="="
        value[2]: String[14,22] value=":hover" value[15,21]
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not([data-x=":hover"]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not([data-x=":hover"]){color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:not([data-x=":hover"]){color:red}
```

## prints {"mode":"copy"}: code

```
a:not([data-x=":hover"]){color:red}
```
