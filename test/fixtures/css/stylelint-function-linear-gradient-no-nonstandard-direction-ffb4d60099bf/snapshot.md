## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] function[35,40|35,39] number[40,43]integer comma[43,44] whitespace[44,45] number[45,48]integer comma[48,49] whitespace[49,50] number[50,53]integer comma[53,54] whitespace[54,55] number[55,58]number right-parenthesis[58,59] whitespace[59,60] percentage[60,62|60,61]integer comma[62,63] whitespace[63,64] hash[64,68|65,68] right-parenthesis[68,69] semicolon[69,70] whitespace[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[5,72]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,69] name="background" name[7,17] value[19,69]
      value: Function[19,69] name="linear-gradient" name[19,34]
        value[0]: Function[35,59] name="rgba" name[35,39]
          value[0]: Number[40,43] value=255 integer value[40,43]
          value[1]: Comma[43,44] value=","
          value[2]: Whitespace[44,45] value=" "
          value[3]: Number[45,48] value=255 integer value[45,48]
          value[4]: Comma[48,49] value=","
          value[5]: Whitespace[49,50] value=" "
          value[6]: Number[50,53] value=255 integer value[50,53]
          value[7]: Comma[53,54] value=","
          value[8]: Whitespace[54,55] value=" "
          value[9]: Number[55,58] value=0.5 value[55,58]
        value[1]: Whitespace[59,60] value=" "
        value[2]: Percentage[60,62] value=0 integer value[60,61]
        value[3]: Comma[62,63] value=","
        value[4]: Whitespace[63,64] value=" "
        value[5]: Hash[64,68] value="000" name[65,68]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(rgba(255, 255, 255, 0.5) 0%, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(#ffffff80 0%,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(rgba(255, 255, 255, 0.5) 0%, #000); }
```
