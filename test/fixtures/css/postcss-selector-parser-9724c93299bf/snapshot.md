## tokenizes: tokens

```
whitespace[0,1] delim[1,2] colon[2,3] ident[3,9] colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] comma[18,19] whitespace[19,22] ident[22,23] colon[23,24] ident[24,29] whitespace[29,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[1,42] block[31,42]
    prelude[0]: Delim[1,2] value="*"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Ident[3,9] value="target"
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Ident[11,17] value="before"
    prelude[6]: Whitespace[17,18] value=" "
    prelude[7]: Comma[18,19] value=","
    prelude[8]: Whitespace[19,22] value="   "
    prelude[9]: Ident[22,23] value="a"
    prelude[10]: Colon[23,24] value=":"
    prelude[11]: Ident[24,29] value="after"
    prelude[12]: Whitespace[29,31] value="  "
    declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
      value: Ident[38,41] value="red"
```

## prints {"mode":"beautify"}: code

```
*:target::before , a:after {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
:target:before,a:after{color:red}
```

## prints {"mode":"copy"}: code

```
 *:target::before ,   a:after  {color:red}
```
