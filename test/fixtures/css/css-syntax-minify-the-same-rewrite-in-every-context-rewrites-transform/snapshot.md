## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,25|13,24] function[25,30|25,29] percentage[30,32|30,31]integer whitespace[32,33] delim[33,34] whitespace[34,35] dimension[35,38|35,36|36,38]integer right-parenthesis[38,39] comma[39,40] number[40,41]integer comma[41,42] function[42,47|42,46] percentage[47,49|47,48]integer whitespace[49,50] delim[50,51] whitespace[51,52] dimension[52,55|52,53|53,55]integer right-parenthesis[55,56] right-parenthesis[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,57] name="transform" name[3,12] value[13,57]
      value: Function[13,57] name="translate3d" name[13,24]
        value[0]: Function[25,39] name="calc" name[25,29]
          value[0]: Percentage[30,32] value=0 integer value[30,31]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Delim[33,34] value="+"
          value[3]: Whitespace[34,35] value=" "
          value[4]: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
        value[1]: Comma[39,40] value=","
        value[2]: Number[40,41] value=0 integer value[40,41]
        value[3]: Comma[41,42] value=","
        value[4]: Function[42,56] name="calc" name[42,46]
          value[0]: Percentage[47,49] value=0 integer value[47,48]
          value[1]: Whitespace[49,50] value=" "
          value[2]: Delim[50,51] value="+"
          value[3]: Whitespace[51,52] value=" "
          value[4]: Dimension[52,55] name="px" value=2 integer name[53,55] value[52,53]
```

## prints {"mode":"beautify"}: code

```
.a {
  transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
}

```

## prints {"mode":"minify"}: code

```
.a{transform:translate3d(1px,0,calc(0% + 2px))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{transform:translate3d(1px,0,calc(0% + 2px))}
```

## prints {"mode":"copy"}: code

```
.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}
```
