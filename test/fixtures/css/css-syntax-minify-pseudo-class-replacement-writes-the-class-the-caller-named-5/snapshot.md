## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] ident[7,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,13] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,12] value="hover"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(:hover) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not(:hover){color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:not(.hovered){color:red}
```

## prints {"mode":"copy"}: code

```
a:not(:hover){color:red}
```
