## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,24|13,23] function[24,29|24,28] dimension[29,33|29,30|30,33]integer whitespace[33,34] delim[34,35] whitespace[35,36] percentage[36,38|36,37]integer right-parenthesis[38,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,40] name="transform" name[3,12] value[13,40]
      value: Function[13,40] name="translateX" name[13,23]
        value: Function[24,39] name="calc" name[24,28]
          value[0]: Dimension[29,33] name="rem" value=1 integer name[30,33] value[29,30]
          value[1]: Whitespace[33,34] value=" "
          value[2]: Delim[34,35] value="-"
          value[3]: Whitespace[35,36] value=" "
          value[4]: Percentage[36,38] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
.a {
  transform: translateX(calc(1rem - 0%));
}

```

## prints {"mode":"minify"}: code

```
.a{transform:translate(1rem)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{transform:translate(1rem)}
```

## prints {"mode":"copy"}: code

```
.a{transform:translateX(calc(1rem - 0%))}
```
