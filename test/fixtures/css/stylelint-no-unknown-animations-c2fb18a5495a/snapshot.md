## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] ident[33,36] whitespace[36,37] dimension[37,42|37,40|40,42]integer whitespace[42,43] function[43,56|43,55] number[56,59]number comma[59,60] whitespace[60,61] number[61,64]number comma[64,65] whitespace[65,66] number[66,69]number comma[69,70] whitespace[70,71] number[71,74]number right-parenthesis[74,75] semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,78] block[20,78]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,75] name="animation" name[22,31] value[33,75]
      value[0]: Ident[33,36] value="foo"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Dimension[37,42] name="ms" value=100 integer name[40,42] value[37,40]
      value[3]: Whitespace[42,43] value=" "
      value[4]: Function[43,75] name="cubic-bezier" name[43,55]
        value[0]: Number[56,59] value=0.1 value[56,59]
        value[1]: Comma[59,60] value=","
        value[2]: Whitespace[60,61] value=" "
        value[3]: Number[61,64] value=0.7 value[61,64]
        value[4]: Comma[64,65] value=","
        value[5]: Whitespace[65,66] value=" "
        value[6]: Number[66,69] value=1 value[66,69]
        value[7]: Comma[69,70] value=","
        value[8]: Whitespace[70,71] value=" "
        value[9]: Number[71,74] value=0.1 value[71,74]
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation: foo 100ms cubic-bezier(0.1, 0.7, 1.0, 0.1);
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation:foo.1s cubic-bezier(.1,.7,1.0,.1)}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} a { animation: foo 100ms cubic-bezier(0.1, 0.7, 1.0, 0.1); }
```
