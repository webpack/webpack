## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,27] whitespace[27,28] ident[28,32] whitespace[32,33] ident[33,39] semicolon[39,40] whitespace[40,41] ident[41,53] colon[53,54] whitespace[54,55] ident[55,60] whitespace[60,61] ident[61,66] whitespace[66,67] ident[67,71] whitespace[71,72] ident[72,78] semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[2,81]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,39] name="border-color" name[4,16] value[18,39]
      value[0]: Ident[18,21] value="red"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,27] value="green"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,32] value="blue"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,39] value="yellow"
    declarations[1]: Declaration[41,78] name="border-color" name[41,53] value[55,78]
      value[0]: Ident[55,60] value="black"
      value[1]: Whitespace[60,61] value=" "
      value[2]: Ident[61,66] value="white"
      value[3]: Whitespace[66,67] value=" "
      value[4]: Ident[67,71] value="gray"
      value[5]: Whitespace[71,72] value=" "
      value[6]: Ident[72,78] value="silver"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: red green blue yellow;
  border-color: black white gray silver;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:red green blue#ff0;border-color:#000#fff gray silver}
```

## prints {"mode":"copy"}: code

```
a { border-color: red green blue yellow; border-color: black white gray silver; }
```
