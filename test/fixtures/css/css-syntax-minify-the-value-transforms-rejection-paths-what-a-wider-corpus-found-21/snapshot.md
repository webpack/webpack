## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,26|12,25]number comma[26,27] percentage[27,40|27,39]number comma[40,41] percentage[41,55|41,54]number right-parenthesis[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,56] name="color" name[2,7] value[8,56]
      value: Function[8,56] name="rgb" name[8,11]
        value[0]: Percentage[12,26] value=67.2549019608 value[12,25]
        value[1]: Comma[26,27] value=","
        value[2]: Percentage[27,40] value=66.862745098 value[27,39]
        value[3]: Comma[40,41] value=","
        value[4]: Percentage[41,55] value=91.9607843137 value[41,54]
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
a{color:rgb(67.2549019608%,66.862745098%,91.9607843137%)}
```
