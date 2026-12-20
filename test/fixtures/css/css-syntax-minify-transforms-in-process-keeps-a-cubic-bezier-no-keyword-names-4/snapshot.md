## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,42|29,41] number[42,44]number comma[44,45] number[45,47]number comma[47,48] number[48,50]number comma[50,51] number[51,53]number right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="transition-timing-function" name[2,28] value[29,54]
      value: Function[29,54] name="cubic-bezier" name[29,41]
        value[0]: Number[42,44] value=0.1 value[42,44]
        value[1]: Comma[44,45] value=","
        value[2]: Number[45,47] value=0.2 value[45,47]
        value[3]: Comma[47,48] value=","
        value[4]: Number[48,50] value=0.3 value[48,50]
        value[5]: Comma[50,51] value=","
        value[6]: Number[51,53] value=0.4 value[51,53]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: cubic-bezier(0.1, 0.2, 0.3, 0.4);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:cubic-bezier(.1,.2,.3,.4)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:cubic-bezier(.1,.2,.3,.4)}
```
