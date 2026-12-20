## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,9] colon[9,10] function[10,15|10,14] dimension[15,18|15,16|16,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] ident[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[26,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,9] value="x"
      value[1]: Colon[9,10] value=":"
      value[2]: Function[10,25] name="calc" name[10,14]
        value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
    rules: QualifiedRule[27,33] block[28,33]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,32] name="b" name[29,30] value[31,32]
        value: Ident[31,32] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (x:calc(1px + 2px)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (x:3px){a{b:c}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","Ident","Hash","Comment"],"exit":true,"at":[{"type":"AtRule","do":"skipChildren"}]}}: visits

```
AtRule[0,34] !skipChildren
/AtRule
```

## prints {"visit":{"types":["AtRule","Ident","Hash","Comment"],"exit":true,"at":[{"type":"AtRule","do":"skipChildren"}]}}: visits

```
AtRule[0,34] !skipChildren
/AtRule
```

## prints {"mode":"minify","visit":{"types":["AtRule","Ident","Hash","Comment"],"exit":true,"at":[{"type":"AtRule","do":"skipChildren"}]}}: code

```
@media (x:3px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (x:calc(1px + 2px)){a{b:c}}
```
