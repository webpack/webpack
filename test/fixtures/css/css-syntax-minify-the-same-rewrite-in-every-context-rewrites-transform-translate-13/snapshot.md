## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,39|29,38] dimension[39,42|39,40|40,42]integer comma[42,43] dimension[43,47|43,45|45,47]integer right-parenthesis[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="starting-style" name[1,15] block[15,50]
    rules: QualifiedRule[16,49] block[18,49]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,48] name="transform" name[19,28] value[29,48]
        value: Function[29,48] name="translate" name[29,38]
          value[0]: Dimension[39,42] name="px" value=1 integer name[40,42] value[39,40]
          value[1]: Comma[42,43] value=","
          value[2]: Dimension[43,47] name="vw" value=-2 integer name[45,47] value[43,45]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translate(1px,-2vw)}}
```
