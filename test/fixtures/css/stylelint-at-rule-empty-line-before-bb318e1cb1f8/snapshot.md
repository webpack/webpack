## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] whitespace[10,11] left-parenthesis[11,12] ident[12,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,27] at-keyword[27,30|28,30] whitespace[30,31] left-parenthesis[31,32] ident[32,37] right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,47] right-curly-bracket[47,48] whitespace[48,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: AtRule[7,20] name="if" name[8,10] block[18,20]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,17] value="("
      value: Ident[12,16] value="true"
    prelude[2]: Whitespace[17,18] value=" "
  rules[1]: AtRule[27,48] name="if" name[28,30] block[39,48]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: SimpleBlock[31,38] value="("
      value: Ident[32,37] value="false"
    prelude[2]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@if (true) {
}
@if (false) {
}

```

## prints {"mode":"minify"}: code

```
@if (true){}@if (false){}
```

## prints {"mode":"copy"}: code

```

      @if (true) {}
      @if (false) {
      }
    
```
