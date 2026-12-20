## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] comma[35,36] hash[36,40|37,40]# comma[40,41] hash[41,45|42,45] whitespace[45,46] percentage[46,49|46,48]integer comma[49,50] ident[50,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="background" name[2,12] value[13,54]
      value: Function[13,54] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Comma[35,36] value=","
        value[4]: Hash[36,40] value="ff0" id name[37,40]
        value[5]: Comma[40,41] value=","
        value[6]: Hash[41,45] value="000" name[42,45]
        value[7]: Whitespace[45,46] value=" "
        value[8]: Percentage[46,49] value=40 integer value[46,48]
        value[9]: Comma[49,50] value=","
        value[10]: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, #ff0, #000 40%, red);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0deg,#ff0,#000 40%,red)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top,#ff0,#000 40%,red)}
```
