## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,5|2,4] colon[5,6] ident[6,11] comma[11,12] delim[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="is" name[2,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Ident[6,11] value="hover"
      value[2]: Comma[11,12] value=","
      value[3]: Delim[12,13] value="."
      value[4]: Ident[13,14] value="x"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a:is(:hover, .x) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:is(:hover,.x){color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:is(.hovered,.x){color:red}
```

## prints {"mode":"copy"}: code

```
a:is(:hover,.x){color:red}
```
