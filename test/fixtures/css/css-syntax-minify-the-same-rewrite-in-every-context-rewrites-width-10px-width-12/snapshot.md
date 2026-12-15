## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] ident[30,35] colon[35,36] function[36,41|36,40] function[41,45|41,44] ident[45,48] right-parenthesis[48,49] delim[49,50] number[50,51]integer right-parenthesis[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="starting-style" name[1,15] block[15,54]
    rules: QualifiedRule[16,53] block[18,53]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,29] name="width" name[19,24] value[25,29]
        value: Dimension[25,29] name="px" value=10 integer name[27,29] value[25,27]
      declarations[1]: Declaration[30,52] name="width" name[30,35] value[36,52]
        value: Function[36,52] name="calc" name[36,40]
          value[0]: Function[41,49] name="var" name[41,44]
            value: Ident[45,48] value="--w"
          value[1]: Delim[49,50] value="*"
          value[2]: Number[50,51] value=2 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{width:10px;width:calc(var(--w)*2)}}
```
