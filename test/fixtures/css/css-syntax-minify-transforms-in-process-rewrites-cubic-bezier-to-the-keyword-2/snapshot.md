## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,42|29,41] number[42,45]number comma[45,46] number[46,48]number comma[48,49] number[49,52]number comma[52,53] number[53,54]integer right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="transition-timing-function" name[2,28] value[29,55]
      value: Function[29,55] name="cubic-bezier" name[29,41]
        value[0]: Number[42,45] value=0.25 value[42,45]
        value[1]: Comma[45,46] value=","
        value[2]: Number[46,48] value=0.1 value[46,48]
        value[3]: Comma[48,49] value=","
        value[4]: Number[49,52] value=0.25 value[49,52]
        value[5]: Comma[52,53] value=","
        value[6]: Number[53,54] value=1 integer value[53,54]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:ease}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:cubic-bezier(.25,.1,.25,1)}
```
