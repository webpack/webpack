## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] delim[18,19] ident[19,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] function[29,33|29,32] ident[33,40] right-parenthesis[40,41] right-curly-bracket[41,42] at-keyword[42,52|43,52] whitespace[52,53] ident[53,60] left-curly-bracket[60,61] ident[61,65] left-curly-bracket[65,66] ident[66,73] colon[73,74] number[74,75]integer right-curly-bracket[75,76] ident[76,78] left-curly-bracket[78,79] ident[79,86] colon[86,87] number[87,88]integer right-curly-bracket[88,89] right-curly-bracket[89,90] delim[90,91] ident[91,94] left-curly-bracket[94,95] ident[95,100] colon[100,101] ident[101,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules[0]: QualifiedRule[0,18] block[5,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,17] name="--color" name[6,13] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[18,42] block[22,42]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,22] value="foo"
    declarations: Declaration[23,41] name="color" name[23,28] value[29,41]
      value: Function[29,41] name="var" name[29,32]
        value: Ident[33,40] value="--color"
  rules[2]: AtRule[42,90] name="keyframes" name[43,52] block[60,90]
    prelude[0]: Whitespace[52,53] value=" "
    prelude[1]: Ident[53,60] value="fade-in"
    rules[0]: QualifiedRule[61,76] block[65,76]
      prelude: Ident[61,65] value="from"
      declarations: Declaration[66,75] name="opacity" name[66,73] value[74,75]
        value: Number[74,75] value=0 integer value[74,75]
    rules[1]: QualifiedRule[76,89] block[78,89]
      prelude: Ident[76,78] value="to"
      declarations: Declaration[79,88] name="opacity" name[79,86] value[87,88]
        value: Number[87,88] value=1 integer value[87,88]
  rules[3]: QualifiedRule[90,107] block[94,107]
    prelude[0]: Delim[90,91] value="."
    prelude[1]: Ident[91,94] value="bar"
    declarations: Declaration[95,106] name="color" name[95,100] value[101,106]
      value: Ident[101,106] value="green"
```

## prints {"mode":"beautify"}: code

```
:root {
  --color: red;
}
.foo {
  color: var(--color);
}
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.bar {
  color: green;
}

```

## prints {"mode":"minify"}: code

```
:root{--color:red}.foo{color:var(--color)}@keyframes fade-in{0%{opacity:0}to{opacity:1}}.bar{color:green}
```

## prints {"mode":"minify","unusedSymbols":["foo","fade-in","--color"]}: code

```
.bar{color:green}
```

## prints {"mode":"copy"}: code

```
:root{--color:red}.foo{color:var(--color)}@keyframes fade-in{from{opacity:0}to{opacity:1}}.bar{color:green}
```
