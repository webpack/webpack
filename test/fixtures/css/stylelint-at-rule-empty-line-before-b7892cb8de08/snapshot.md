## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,12|8,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,34] semicolon[34,35] whitespace[35,42] right-curly-bracket[42,43] whitespace[43,50] at-keyword[50,53|51,53] whitespace[53,54] ident[54,58] whitespace[58,59] left-curly-bracket[59,60] right-curly-bracket[60,61] whitespace[61,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: AtRule[7,43] name="else" name[8,12] block[13,43]
    prelude: Whitespace[12,13] value=" "
    declarations: Declaration[23,34] name="color" name[23,28] value[30,34]
      value: Ident[30,34] value="pink"
  rules[1]: AtRule[50,61] name="if" name[51,53] block[59,61]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,58] value="true"
    prelude[2]: Whitespace[58,59] value=" "
```

## prints {"mode":"beautify"}: code

```
@else {
  color: pink;
}
@if true {
}

```

## prints {"mode":"minify"}: code

```
@else{color:pink}@if true{}
```

## prints {"mode":"copy"}: code

```

      @else {
        color: pink;
      }
      @if true {}
    
```
