## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] function[7,13|7,12] number[13,14]integer right-parenthesis[14,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Function[7,15] name="hover" name[7,12]
        value: Number[13,14] value=1 integer value[13,14]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(:hover(1)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not(:hover(1)){color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:not(:hover(1)){color:red}
```

## prints {"mode":"copy"}: code

```
a:not(:hover(1)){color:red}
```
