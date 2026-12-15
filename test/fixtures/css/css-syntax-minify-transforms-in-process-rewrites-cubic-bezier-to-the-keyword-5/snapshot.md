## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,42|29,41] number[42,45]number comma[45,46] number[46,47]integer comma[47,48] number[48,51]number comma[51,52] number[52,53]integer right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="transition-timing-function" name[2,28] value[29,54]
      value: Function[29,54] name="cubic-bezier" name[29,41]
        value[0]: Number[42,45] value=0.42 value[42,45]
        value[1]: Comma[45,46] value=","
        value[2]: Number[46,47] value=0 integer value[46,47]
        value[3]: Comma[47,48] value=","
        value[4]: Number[48,51] value=0.58 value[48,51]
        value[5]: Comma[51,52] value=","
        value[6]: Number[52,53] value=1 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:ease-in-out}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:cubic-bezier(.42,0,.58,1)}
```
