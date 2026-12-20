## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] ident[19,20] colon[20,21] function[21,31|21,30] whitespace[31,32] dimension[32,34|32,33|33,34]integer whitespace[34,35] delim[35,36] whitespace[36,37] number[37,38]integer whitespace[38,39] right-parenthesis[39,40] right-parenthesis[40,41] left-curly-bracket[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="supports" name[1,9] block[41,55]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,41] name="selector" name[10,18]
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Function[21,40] name="nth-child" name[21,30]
        value[0]: Whitespace[31,32] value=" "
        value[1]: Dimension[32,34] name="n" value=2 integer name[33,34] value[32,33]
        value[2]: Whitespace[34,35] value=" "
        value[3]: Delim[35,36] value="+"
        value[4]: Whitespace[36,37] value=" "
        value[5]: Number[37,38] value=1 integer value[37,38]
        value[6]: Whitespace[38,39] value=" "
    rules: QualifiedRule[42,54] block[43,54]
      prelude: Ident[42,43] value="a"
      declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
        value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(a:nth-child(2n + 1)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(a:nth-child(2n+1)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(a:nth-child( 2n + 1 )){a{color:red}}
```
