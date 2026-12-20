## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] function[15,19|15,18] ident[19,24] right-parenthesis[24,25] whitespace[25,26] function[26,30|26,29] ident[30,35] right-parenthesis[35,36] whitespace[36,37] function[37,41|37,40] ident[41,46] right-parenthesis[46,47] whitespace[47,48] delim[48,49] whitespace[49,50] function[50,54|50,53] ident[54,61] right-parenthesis[61,62] right-parenthesis[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="color" name[4,9] value[11,63]
      value: Function[11,63] name="hsl" name[11,14]
        value[0]: Function[15,25] name="var" name[15,18]
          value: Ident[19,24] value="--hue"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Function[26,36] name="var" name[26,29]
          value: Ident[30,35] value="--sat"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Function[37,47] name="var" name[37,40]
          value: Ident[41,46] value="--sat"
        value[5]: Whitespace[47,48] value=" "
        value[6]: Delim[48,49] value="/"
        value[7]: Whitespace[49,50] value=" "
        value[8]: Function[50,62] name="var" name[50,53]
          value: Ident[54,61] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(var(--hue) var(--sat) var(--sat) / var(--alpha));
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(var(--hue) var(--sat) var(--sat) / var(--alpha))}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(var(--hue) var(--sat) var(--sat) / var(--alpha)) }
```
