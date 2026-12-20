## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] whitespace[15,16] ident[16,22] whitespace[22,23] ident[23,29] whitespace[29,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="content" name[2,9] value[10,31]
      value: Function[10,31] name="attr" name[10,14]
        value[0]: Whitespace[15,16] value=" "
        value[1]: Ident[16,22] value="data-x"
        value[2]: Whitespace[22,23] value=" "
        value[3]: Ident[23,29] value="string"
        value[4]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  content: attr(data-x string);
}

```

## prints {"mode":"minify"}: code

```
a{content:attr(data-x string )}
```

## prints {"mode":"copy"}: code

```
a{content:attr( data-x string )}
```
