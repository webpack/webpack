## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,28|13,27] ident[28,32] whitespace[32,33] dimension[33,38|33,35|35,38]integer comma[38,39] ident[39,42] whitespace[42,43] dimension[43,48|43,45|45,48]integer whitespace[48,49] dimension[49,54|49,51|51,54]integer comma[54,55] ident[55,59] right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="background" name[2,12] value[13,60]
      value: Function[13,60] name="conic-gradient" name[13,27]
        value[0]: Ident[28,32] value="from"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Dimension[33,38] name="deg" value=45 integer name[35,38] value[33,35]
        value[3]: Comma[38,39] value=","
        value[4]: Ident[39,42] value="red"
        value[5]: Whitespace[42,43] value=" "
        value[6]: Dimension[43,48] name="deg" value=10 integer name[45,48] value[43,45]
        value[7]: Whitespace[48,49] value=" "
        value[8]: Dimension[49,54] name="deg" value=20 integer name[51,54] value[49,51]
        value[9]: Comma[54,55] value=","
        value[10]: Ident[55,59] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: conic-gradient(from 45deg, red 10deg 20deg, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:conic-gradient(from 45deg,red 10deg 20deg,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{background:conic-gradient(from 45deg,red 10deg,red 20deg,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:conic-gradient(from 45deg,red 10deg 20deg,blue)}
```
