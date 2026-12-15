## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,14|11,13] function[14,20|14,19] ident[20,23] right-parenthesis[23,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="if" name[11,13]
        value[0]: Function[14,24] name="media" name[14,19]
          value: Ident[20,23] value="all"
        value[1]: Colon[24,25] value=":"
        value[2]: Whitespace[25,26] value=" "
        value[3]: Ident[26,29] value="red"
        value[4]: Semicolon[29,30] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  color: if(media(all): red;);
}

```

## prints {"mode":"minify"}: code

```
a{color:if(media(all): red;)}
```

## prints {"mode":"copy"}: code

```
a { color: if(media(all): red;); }
```
