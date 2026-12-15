## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,12|8,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,34] semicolon[34,35] whitespace[35,42] right-curly-bracket[42,43] whitespace[43,51] at-keyword[51,54|52,54] whitespace[54,55] ident[55,59] whitespace[59,60] left-curly-bracket[60,61] right-curly-bracket[61,62] whitespace[62,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: AtRule[7,43] name="else" name[8,12] block[13,43]
    prelude: Whitespace[12,13] value=" "
    declarations: Declaration[23,34] name="color" name[23,28] value[30,34]
      value: Ident[30,34] value="pink"
  rules[1]: AtRule[51,62] name="if" name[52,54] block[60,62]
    prelude[0]: Whitespace[54,55] value=" "
    prelude[1]: Ident[55,59] value="true"
    prelude[2]: Whitespace[59,60] value=" "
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
