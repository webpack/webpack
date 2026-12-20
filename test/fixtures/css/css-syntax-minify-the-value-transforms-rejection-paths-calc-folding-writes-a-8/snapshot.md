## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,42|29,41] function[42,47|42,46] number[47,48]integer delim[48,49] number[49,50]integer right-parenthesis[50,51] comma[51,52] number[52,53]integer comma[53,54] number[54,55]integer comma[55,56] number[56,57]integer right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="transition-timing-function" name[2,28] value[29,58]
      value: Function[29,58] name="cubic-bezier" name[29,41]
        value[0]: Function[42,51] name="calc" name[42,46]
          value[0]: Number[47,48] value=1 integer value[47,48]
          value[1]: Delim[48,49] value="/"
          value[2]: Number[49,50] value=2 integer value[49,50]
        value[1]: Comma[51,52] value=","
        value[2]: Number[52,53] value=0 integer value[52,53]
        value[3]: Comma[53,54] value=","
        value[4]: Number[54,55] value=1 integer value[54,55]
        value[5]: Comma[55,56] value=","
        value[6]: Number[56,57] value=1 integer value[56,57]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: cubic-bezier(calc(1/2), 0, 1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:cubic-bezier(calc(.5),0,1,1)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:cubic-bezier(calc(1/2),0,1,1)}
```
