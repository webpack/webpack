## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] colon[6,7] function[7,9|7,8] url[9,19|13,18] right-parenthesis[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Colon[6,7] value=":"
    prelude[7]: Function[7,20] name="x" name[7,8]
      value: Url[9,19] value="p.png" value[13,18]
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b :x(url(p.png)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b :x(url(p.png)){color:red}
```

## prints {"skip":{"selectorPrelude":true},"visit":{"types":["QualifiedRule","Declaration","Url"],"fields":["name","value"],"exit":false}}: visits

```
QualifiedRule[0,31] name="" value=""
Url[9,19] name="" value="p.png"
Declaration[21,30] name="color" value=""
```

## prints {"mode":"copy"}: code

```
.a .b :x(url(p.png)){color:red}
```
