## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] delim[15,16] string[16,43|17,42] right-square-bracket[43,44] left-square-bracket[44,45] ident[45,59] delim[59,60] string[60,87|61,86] right-square-bracket[87,88] left-curly-bracket[88,89] ident[89,94] colon[94,95] ident[95,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[0,99] block[88,99]
    prelude[0]: SimpleBlock[0,44] value="["
      value[0]: Ident[1,15] value="data-weird-foo"
      value[1]: Delim[15,16] value="="
      value[2]: String[16,43] value="foo1=weirder foo2=weirder" value[17,42]
    prelude[1]: SimpleBlock[44,88] value="["
      value[0]: Ident[45,59] value="data-weird-bar"
      value[1]: Delim[59,60] value="="
      value[2]: String[60,87] value="bar1=weirder bar2=weirder" value[61,86]
    declarations: Declaration[89,98] name="color" name[89,94] value[95,98]
      value: Ident[95,98] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-foo="foo1=weirder foo2=weirder"][data-weird-bar="bar1=weirder bar2=weirder"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-foo="foo1=weirder foo2=weirder"][data-weird-bar="bar1=weirder bar2=weirder"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-foo="foo1=weirder foo2=weirder"][data-weird-bar="bar1=weirder bar2=weirder"]{color:red}
```
