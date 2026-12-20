## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,41|29,40] dimension[41,44|41,42|42,44]integer comma[44,45] number[45,46]integer comma[46,47] function[47,52|47,51] percentage[52,54|52,53]integer whitespace[54,55] delim[55,56] whitespace[56,57] dimension[57,60|57,58|58,60]integer right-parenthesis[60,61] right-parenthesis[61,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="starting-style" name[1,15] block[15,64]
    rules: QualifiedRule[16,63] block[18,63]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,62] name="transform" name[19,28] value[29,62]
        value: Function[29,62] name="translate3d" name[29,40]
          value[0]: Dimension[41,44] name="px" value=1 integer name[42,44] value[41,42]
          value[1]: Comma[44,45] value=","
          value[2]: Number[45,46] value=0 integer value[45,46]
          value[3]: Comma[46,47] value=","
          value[4]: Function[47,61] name="calc" name[47,51]
            value[0]: Percentage[52,54] value=0 integer value[52,53]
            value[1]: Whitespace[54,55] value=" "
            value[2]: Delim[55,56] value="+"
            value[3]: Whitespace[56,57] value=" "
            value[4]: Dimension[57,60] name="px" value=2 integer name[58,60] value[57,58]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translate3d(1px, 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```
