## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,17] semicolon[17,18] ident[18,29] colon[29,30] function[30,35|30,34] dimension[35,38|35,36|36,38]integer whitespace[38,39] delim[39,40] whitespace[40,41] dimension[41,44|41,42|42,44]integer right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="font" name[2,6] value[7,17]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="serif"
    declarations[1]: Declaration[18,45] name="line-height" name[18,29] value[30,45]
      value: Function[30,45] name="calc" name[30,34]
        value[0]: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
        value[1]: Whitespace[38,39] value=" "
        value[2]: Delim[39,40] value="+"
        value[3]: Whitespace[40,41] value=" "
        value[4]: Dimension[41,44] name="em" value=1 integer name[42,44] value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px serif;
  line-height: calc(1px + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{font:12px serif;line-height:calc(1px + 1em)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px serif;line-height:calc(1px + 1em)}
```

## prints {"mode":"copy"}: code

```
a{font:12px serif;line-height:calc(1px + 1em)}
```
