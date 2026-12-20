## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,24] whitespace[24,25] function[25,29|25,28] ident[29,34] right-parenthesis[34,35] whitespace[35,36] delim[36,37] whitespace[37,38] number[38,41]number right-parenthesis[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="color" name[4,9] value[11,42]
      value: Function[11,42] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,24] value="blue"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Function[25,35] name="var" name[25,28]
          value: Ident[29,34] value="--hsl"
        value[5]: Whitespace[35,36] value=" "
        value[6]: Delim[36,37] value="/"
        value[7]: Whitespace[37,38] value=" "
        value[8]: Number[38,41] value=0.5 value[38,41]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from blue var(--hsl) / 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(from blue var(--hsl) / .5)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(from blue var(--hsl) / 0.5) }
```
