## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] left-parenthesis[10,11] ident[11,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,25] right-curly-bracket[25,26] whitespace[26,27] at-keyword[27,32|28,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,41] right-curly-bracket[41,42] whitespace[42,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[7,26] name="if" name[8,10] block[17,26]
    prelude[0]: SimpleBlock[10,16] value="("
      value: Ident[11,15] value="true"
    prelude[1]: Whitespace[16,17] value=" "
  rules[1]: AtRule[27,42] name="else" name[28,32] block[33,42]
    prelude: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@if (true) {
}
@else {
}

```

## prints {"mode":"minify"}: code

```
@if (true){}@else{}
```

## prints {"mode":"copy"}: code

```

      @if(true) {
      } @else {
      }
    
```
