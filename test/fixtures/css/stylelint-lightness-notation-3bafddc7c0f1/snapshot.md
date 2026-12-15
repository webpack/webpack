## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] function[17,21|17,20] ident[21,32] right-parenthesis[32,33] whitespace[33,34] function[34,38|34,37] ident[38,46] right-parenthesis[46,47] whitespace[47,48] function[48,52|48,51] ident[52,57] right-parenthesis[57,58] whitespace[58,59] delim[59,60] whitespace[60,61] function[61,65|61,64] ident[65,72] right-parenthesis[72,73] right-parenthesis[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,75] name="color" name[4,9] value[11,74]
      value: Function[11,74] name="oklch" name[11,16]
        value[0]: Function[17,33] name="var" name[17,20]
          value: Ident[21,32] value="--lightness"
        value[1]: Whitespace[33,34] value=" "
        value[2]: Function[34,47] name="var" name[34,37]
          value: Ident[38,46] value="--chroma"
        value[3]: Whitespace[47,48] value=" "
        value[4]: Function[48,58] name="var" name[48,51]
          value: Ident[52,57] value="--hue"
        value[5]: Whitespace[58,59] value=" "
        value[6]: Delim[59,60] value="/"
        value[7]: Whitespace[60,61] value=" "
        value[8]: Function[61,73] name="var" name[61,64]
          value: Ident[65,72] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(var(--lightness) var(--chroma) var(--hue) / var(--alpha));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(var(--lightness) var(--chroma) var(--hue) / var(--alpha))}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(var(--lightness) var(--chroma) var(--hue) / var(--alpha)) }
```
