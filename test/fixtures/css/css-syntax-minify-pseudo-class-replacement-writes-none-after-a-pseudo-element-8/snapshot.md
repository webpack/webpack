## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] ident[7,8] right-parenthesis[8,9] colon[9,10] ident[10,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,9] name="not" name[2,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="x"
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Ident[10,15] value="hover"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(.x):hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not(.x):hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:not(.x).hovered{color:red}
```

## prints {"mode":"copy"}: code

```
a:not(.x):hover{color:red}
```
