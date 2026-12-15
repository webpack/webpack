## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] function[33,37|33,36] function[37,41|37,40] ident[41,46] right-parenthesis[46,47] whitespace[47,48] function[48,52|48,51] ident[52,57] right-parenthesis[57,58] whitespace[58,59] number[59,60]integer right-parenthesis[60,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
    declarations[1]: Declaration[16,24] name="--bar" name[16,21] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
    declarations[2]: Declaration[26,61] name="color" name[26,31] value[33,61]
      value: Function[33,61] name="rgb" name[33,36]
        value[0]: Function[37,47] name="var" name[37,40]
          value: Ident[41,46] value="--foo"
        value[1]: Whitespace[47,48] value=" "
        value[2]: Function[48,58] name="var" name[48,51]
          value: Ident[52,57] value="--bar"
        value[3]: Whitespace[58,59] value=" "
        value[4]: Number[59,60] value=0 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1px;
  --bar: 0;
  color: rgb(var(--foo) var(--bar) 0);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1px;--bar:0;color:rgb(var(--foo) var(--bar) 0)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1px; --bar: 0; color: rgb(var(--foo) var(--bar) 0); }
```
