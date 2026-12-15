## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,40|29,39] function[40,45|40,44] percentage[45,47|45,46]integer whitespace[47,48] delim[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer right-parenthesis[53,54] right-parenthesis[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="starting-style" name[1,15] block[15,57]
    rules: QualifiedRule[16,56] block[18,56]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,55] name="transform" name[19,28] value[29,55]
        value: Function[29,55] name="translateZ" name[29,39]
          value: Function[40,54] name="calc" name[40,44]
            value[0]: Percentage[45,47] value=0 integer value[45,46]
            value[1]: Whitespace[47,48] value=" "
            value[2]: Delim[48,49] value="+"
            value[3]: Whitespace[49,50] value=" "
            value[4]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translateZ(calc(0% + 1px))}}
```
