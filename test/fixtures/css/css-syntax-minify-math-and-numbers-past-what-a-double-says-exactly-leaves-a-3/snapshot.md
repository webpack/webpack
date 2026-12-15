## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] left-parenthesis[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="width" name[2,7] value[8,23]
      value: Function[8,23] name="calc" name[8,12]
        value: SimpleBlock[13,22] value="("
          value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
          value[1]: Whitespace[17,18] value=" "
          value[2]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc((1px 2px));
}

```

## prints {"mode":"minify"}: code

```
a{width:calc((1px 2px))}
```

## prints {"mode":"copy"}: code

```
a{width:calc((1px 2px))}
```
