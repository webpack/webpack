## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] ident[36,48] colon[48,49] whitespace[49,50] ident[50,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="border-inline-start-color" name[4,29] value[31,34]
      value: Ident[31,34] value="red"
    declarations[1]: Declaration[36,55] name="border-style" name[36,48] value[50,55]
      value: Ident[50,55] value="solid"
```

## prints {"mode":"beautify"}: code

```
a {
  border-inline-start-color: red;
  border-style: solid;
}

```

## prints {"mode":"minify"}: code

```
a{border-inline-start-color:red;border-style:solid}
```

## prints {"mode":"copy"}: code

```
a { border-inline-start-color: red; border-style: solid; }
```
