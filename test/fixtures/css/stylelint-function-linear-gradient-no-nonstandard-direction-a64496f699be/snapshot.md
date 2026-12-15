## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] dimension[35,42|35,38|38,42]integer comma[42,43] whitespace[43,44] hash[44,48|45,48]# comma[48,49] whitespace[49,50] hash[50,54|51,54] right-parenthesis[54,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[5,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,55] name="background" name[7,17] value[19,55]
      value: Function[19,55] name="linear-gradient" name[19,34]
        value[0]: Dimension[35,42] name="grad" value=100 integer name[38,42] value[35,38]
        value[1]: Comma[42,43] value=","
        value[2]: Whitespace[43,44] value=" "
        value[3]: Hash[44,48] value="fff" id name[45,48]
        value[4]: Comma[48,49] value=","
        value[5]: Whitespace[49,50] value=" "
        value[6]: Hash[50,54] value="000" name[51,54]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(100grad, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(90deg,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(100grad, #fff, #000); }
```
