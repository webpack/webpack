## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] percentage[19,21|19,20]integer right-parenthesis[21,22] whitespace[22,23] function[23,30|23,29] ident[30,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="inset" name[2,7] value[8,34]
      value[0]: Function[8,22] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Percentage[19,21] value=1 integer value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Function[23,34] name="anchor" name[23,29]
        value: Ident[30,33] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: calc(1px + 1%) anchor(top);
}

```

## prints {"mode":"minify"}: code

```
a{inset:calc(1px + 1%)anchor(top)}
```

## prints {"mode":"minify","environment":{"browsers":["edge 18"]}}: code

```
a{top:calc(1px + 1%);right:anchor(top);bottom:calc(1px + 1%);left:anchor(top)}
```

## prints {"mode":"copy"}: code

```
a{inset:calc(1px + 1%) anchor(top)}
```
