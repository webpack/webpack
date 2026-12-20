## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,27|16,26] function[27,32|27,31] percentage[32,34|32,33]integer whitespace[34,35] delim[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer right-parenthesis[40,41] right-parenthesis[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,43] block[5,43]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,42] name="transform" name[6,15] value[16,42]
        value: Function[16,42] name="translateZ" name[16,26]
          value: Function[27,41] name="calc" name[27,31]
            value[0]: Percentage[32,34] value=0 integer value[32,33]
            value[1]: Whitespace[34,35] value=" "
            value[2]: Delim[35,36] value="+"
            value[3]: Whitespace[36,37] value=" "
            value[4]: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translateZ(calc(0% + 1px))}}
```
