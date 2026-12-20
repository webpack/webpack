## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,26|12,25]number comma[26,27] whitespace[27,28] percentage[28,41|28,40]number comma[41,42] whitespace[42,43] percentage[43,57|43,56]number right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="color" name[2,7] value[8,58]
      value: Function[8,58] name="rgb" name[8,11]
        value[0]: Percentage[12,26] value=67.2549019608 value[12,25]
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Percentage[28,41] value=66.862745098 value[28,40]
        value[4]: Comma[41,42] value=","
        value[5]: Whitespace[42,43] value=" "
        value[6]: Percentage[43,57] value=91.9607843137 value[43,56]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(67.2549019608%, 66.862745098%, 91.9607843137%);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(67.2549019608%,66.862745098%,91.9607843137%)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(67.2549019608%, 66.862745098%, 91.9607843137%)}
```
