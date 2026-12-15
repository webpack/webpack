## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,26] colon[26,27] ident[27,31] semicolon[31,32] ident[32,56] colon[56,57] ident[57,62] semicolon[62,63] ident[63,87] colon[87,88] function[88,93|88,92] function[93,97|93,96] ident[97,100] right-parenthesis[100,101] comma[101,102] function[102,106|102,105] ident[106,109] right-parenthesis[109,110] right-parenthesis[110,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules: QualifiedRule[0,112] block[1,112]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,31] name="border-block-start-width" name[2,26] value[27,31]
      value: Ident[27,31] value="thin"
    declarations[1]: Declaration[32,62] name="border-block-start-style" name[32,56] value[57,62]
      value: Ident[57,62] value="solid"
    declarations[2]: Declaration[63,111] name="border-block-start-color" name[63,87] value[88,111]
      value: Function[88,111] name="rgba" name[88,92]
        value[0]: Function[93,101] name="var" name[93,96]
          value: Ident[97,100] value="--c"
        value[1]: Comma[101,102] value=","
        value[2]: Function[102,110] name="var" name[102,105]
          value: Ident[106,109] value="--o"
```

## prints {"mode":"beautify"}: code

```
a {
  border-block-start-width: thin;
  border-block-start-style: solid;
  border-block-start-color: rgba(var(--c), var(--o));
}

```

## prints {"mode":"minify"}: code

```
a{border-block-start-width:thin;border-block-start-style:solid;border-block-start-color:rgba(var(--c),var(--o))}
```

## prints {"mode":"copy"}: code

```
a{border-block-start-width:thin;border-block-start-style:solid;border-block-start-color:rgba(var(--c),var(--o))}
```
