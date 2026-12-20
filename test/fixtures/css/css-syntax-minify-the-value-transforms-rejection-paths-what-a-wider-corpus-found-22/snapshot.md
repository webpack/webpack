## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,15|8,14] percentage[15,29|15,28]number comma[29,30] whitespace[30,31] percentage[31,44|31,43]number comma[44,45] whitespace[45,46] percentage[46,60|46,59]number right-parenthesis[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,61] name="color" name[2,7] value[8,61]
      value: Function[8,61] name="rgb" name[8,14]
        value[0]: Percentage[15,29] value=67.2549019608 value[15,28]
        value[1]: Comma[29,30] value=","
        value[2]: Whitespace[30,31] value=" "
        value[3]: Percentage[31,44] value=66.862745098 value[31,43]
        value[4]: Comma[44,45] value=","
        value[5]: Whitespace[45,46] value=" "
        value[6]: Percentage[46,60] value=91.9607843137 value[46,59]
```

## prints {"mode":"beautify"}: code

```
a {
  color: r\67 b(67.2549019608%, 66.862745098%, 91.9607843137%);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(67.2549019608%,66.862745098%,91.9607843137%)}
```

## prints {"mode":"copy"}: code

```
a{color:r\67 b(67.2549019608%, 66.862745098%, 91.9607843137%)}
```
