## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,13|9,12] ident[13,17] whitespace[17,18] ident[18,21] whitespace[21,22] function[22,27|22,26] ident[27,28] whitespace[28,29] delim[29,30] whitespace[30,31] dimension[31,36|31,32|32,36]integer right-parenthesis[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] ident[40,41] right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,42] name="color" name[3,8] value[9,42]
      value: Function[9,42] name="hsl" name[9,12]
        value[0]: Ident[13,17] value="from"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Ident[18,21] value="red"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Function[22,37] name="calc" name[22,26]
          value[0]: Ident[27,28] value="h"
          value[1]: Whitespace[28,29] value=" "
          value[2]: Delim[29,30] value="*"
          value[3]: Whitespace[30,31] value=" "
          value[4]: Dimension[31,36] name="turn" value=1 integer name[32,36] value[31,32]
        value[5]: Whitespace[37,38] value=" "
        value[6]: Ident[38,39] value="s"
        value[7]: Whitespace[39,40] value=" "
        value[8]: Ident[40,41] value="l"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: hsl(from red calc(h * 1turn) s l);
}

```

## prints {"mode":"minify"}: code

```
.a{color:hsl(from red calc(h*1turn) s l)}
```

## prints {"mode":"copy"}: code

```
.a{color:hsl(from red calc(h * 1turn) s l)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{color:hsl(from red calc(h*1turn) s l)}
```
