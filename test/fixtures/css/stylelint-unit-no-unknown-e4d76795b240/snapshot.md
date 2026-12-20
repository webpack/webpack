## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,37|27,36] right-parenthesis[37,38] comma[38,39] whitespace[39,40] function[40,58|40,57] function[58,62|58,61] string[62,74|63,73] right-parenthesis[74,75] whitespace[75,76] dimension[76,78|76,77|77,78]integer right-parenthesis[78,79] comma[79,80] whitespace[80,81] function[81,99|81,98] function[99,103|99,102] string[103,114|104,113] right-parenthesis[114,115] whitespace[115,116] dimension[116,118|116,117|117,118]integer right-parenthesis[118,119] whitespace[119,120] right-curly-bracket[120,121] end=121
```

## parses: tree

```
Stylesheet[0,121]
  rules: QualifiedRule[0,121] block[2,121]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,120] name="background-image" name[4,20] value[22,119]
      value[0]: Function[22,38] name="url" name[22,25]
        value: String[26,37] value="first.png" value[27,36]
      value[1]: Comma[38,39] value=","
      value[2]: Whitespace[39,40] value=" "
      value[3]: Function[40,79] name="-webkit-image-set" name[40,57]
        value[0]: Function[58,75] name="url" name[58,61]
          value: String[62,74] value="second.png" value[63,73]
        value[1]: Whitespace[75,76] value=" "
        value[2]: Dimension[76,78] name="x" value=1 integer name[77,78] value[76,77]
      value[4]: Comma[79,80] value=","
      value[5]: Whitespace[80,81] value=" "
      value[6]: Function[81,119] name="-webkit-image-set" name[81,98]
        value[0]: Function[99,115] name="url" name[99,102]
          value: String[103,114] value="third.png" value[104,113]
        value[1]: Whitespace[115,116] value=" "
        value[2]: Dimension[116,118] name="x" value=1 integer name[117,118] value[116,117]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image:
    url("first.png"), -webkit-image-set(url("second.png") 1x),
    -webkit-image-set(url("third.png") 1x);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(first.png),-webkit-image-set(url(second.png) 1x),-webkit-image-set(url(third.png) 1x)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('first.png'), -webkit-image-set(url('second.png') 1x), -webkit-image-set(url('third.png') 1x) }
```
