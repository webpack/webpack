## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,17] semicolon[17,18] ident[18,29] colon[29,30] function[30,34|30,33] ident[34,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="font" name[2,6] value[7,17]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="serif"
    declarations[1]: Declaration[18,38] name="line-height" name[18,29] value[30,38]
      value: Function[30,38] name="var" name[30,33]
        value: Ident[34,37] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px serif;
  line-height: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{font:12px serif;line-height:var(--x)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px serif;line-height:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{font:12px serif;line-height:var(--x)}
```
