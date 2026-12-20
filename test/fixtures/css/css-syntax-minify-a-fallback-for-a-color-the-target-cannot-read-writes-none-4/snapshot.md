## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] function[29,35|29,34] number[35,38]number whitespace[38,39] number[39,42]number whitespace[42,43] number[43,45]integer right-parenthesis[45,46] comma[46,47] function[47,53|47,52] ident[53,57] whitespace[57,58] number[58,59]integer whitespace[59,60] number[60,61]integer whitespace[61,62] number[62,63]integer right-parenthesis[63,64] right-parenthesis[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,65] name="background" name[2,12] value[13,65]
      value: Function[13,65] name="linear-gradient" name[13,28]
        value[0]: Function[29,46] name="oklch" name[29,34]
          value[0]: Number[35,38] value=0.7 value[35,38]
          value[1]: Whitespace[38,39] value=" "
          value[2]: Number[39,42] value=0.1 value[39,42]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Number[43,45] value=20 integer value[43,45]
        value[1]: Comma[46,47] value=","
        value[2]: Function[47,64] name="color" name[47,52]
          value[0]: Ident[53,57] value="--my"
          value[1]: Whitespace[57,58] value=" "
          value[2]: Number[58,59] value=1 integer value[58,59]
          value[3]: Whitespace[59,60] value=" "
          value[4]: Number[60,61] value=0 integer value[60,61]
          value[5]: Whitespace[61,62] value=" "
          value[6]: Number[62,63] value=0 integer value[62,63]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(oklch(0.7 0.1 20), color(--my 1 0 0));
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(oklch(.7 .1 20),color(--my 1 0 0))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{background:linear-gradient(oklch(.7 .1 20),color(--my 1 0 0))}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(oklch(0.7 0.1 20),color(--my 1 0 0))}
```
