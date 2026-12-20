## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] ident[17,22] whitespace[22,23] ident[23,26] semicolon[26,27] ident[27,40] colon[40,41] dimension[41,44|41,42|42,44]integer whitespace[44,45] ident[45,50] whitespace[50,51] ident[51,54] semicolon[54,55] ident[55,66] colon[66,67] dimension[67,70|67,68|68,70]integer whitespace[70,71] ident[71,76] whitespace[76,77] ident[77,80] semicolon[80,81] ident[81,93] colon[93,94] dimension[94,97|94,95|95,97]integer whitespace[97,98] ident[98,103] whitespace[103,104] ident[104,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: QualifiedRule[0,108] block[1,108]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="border-top" name[2,12] value[13,26]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,26] value="red"
    declarations[1]: Declaration[27,54] name="border-bottom" name[27,40] value[41,54]
      value[0]: Dimension[41,44] name="px" value=1 integer name[42,44] value[41,42]
      value[1]: Whitespace[44,45] value=" "
      value[2]: Ident[45,50] value="solid"
      value[3]: Whitespace[50,51] value=" "
      value[4]: Ident[51,54] value="red"
    declarations[2]: Declaration[55,80] name="border-left" name[55,66] value[67,80]
      value[0]: Dimension[67,70] name="px" value=1 integer name[68,70] value[67,68]
      value[1]: Whitespace[70,71] value=" "
      value[2]: Ident[71,76] value="solid"
      value[3]: Whitespace[76,77] value=" "
      value[4]: Ident[77,80] value="red"
    declarations[3]: Declaration[81,107] name="border-right" name[81,93] value[94,107]
      value[0]: Dimension[94,97] name="px" value=1 integer name[95,97] value[94,95]
      value[1]: Whitespace[97,98] value=" "
      value[2]: Ident[98,103] value="solid"
      value[3]: Whitespace[103,104] value=" "
      value[4]: Ident[104,107] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top: 1px solid red;
  border-bottom: 1px solid red;
  border-left: 1px solid red;
  border-right: 1px solid red;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:1px solid red;border-bottom:1px solid red;border-left:1px solid red;border-right:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-top:1px solid red;border-bottom:1px solid red;border-left:1px solid red;border-right:1px solid red}
```
