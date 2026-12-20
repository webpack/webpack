## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,40|29,39] function[40,45|40,44] dimension[45,49|45,46|46,49]integer whitespace[49,50] delim[50,51] whitespace[51,52] percentage[52,54|52,53]integer right-parenthesis[54,55] right-parenthesis[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="starting-style" name[1,15] block[15,58]
    rules: QualifiedRule[16,57] block[18,57]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,56] name="transform" name[19,28] value[29,56]
        value: Function[29,56] name="translateX" name[29,39]
          value: Function[40,55] name="calc" name[40,44]
            value[0]: Dimension[45,49] name="rem" value=1 integer name[46,49] value[45,46]
            value[1]: Whitespace[49,50] value=" "
            value[2]: Delim[50,51] value="-"
            value[3]: Whitespace[51,52] value=" "
            value[4]: Percentage[52,54] value=0 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translateX(calc(1rem - 0%))}}
```
