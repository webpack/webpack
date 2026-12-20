## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,21|15,20]number whitespace[21,22] number[22,27]number whitespace[27,28] function[28,32|28,31] ident[32,37] right-parenthesis[37,38] whitespace[38,39] delim[39,40] whitespace[40,41] percentage[41,45|41,44]integer right-parenthesis[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="color" name[4,9] value[11,46]
      value: Function[11,46] name="lch" name[11,14]
        value[0]: Percentage[15,21] value=56.29 value[15,20]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,27] value=19.86 value[22,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Function[28,38] name="var" name[28,31]
          value: Ident[32,37] value="--hue"
        value[5]: Whitespace[38,39] value=" "
        value[6]: Delim[39,40] value="/"
        value[7]: Whitespace[40,41] value=" "
        value[8]: Percentage[41,45] value=100 integer value[41,44]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(56.29% 19.86 var(--hue) / 100%);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(56.29% 19.86 var(--hue) / 100%)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(56.29% 19.86 var(--hue) / 100%) }
```
