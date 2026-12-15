## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] left-parenthesis[10,11] ident[11,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,25] right-curly-bracket[25,26] whitespace[26,27] at-keyword[27,38|28,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,47] right-curly-bracket[47,48] whitespace[48,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: AtRule[7,26] name="if" name[8,10] block[17,26]
    prelude[0]: SimpleBlock[10,16] value="("
      value: Ident[11,15] value="true"
    prelude[1]: Whitespace[16,17] value=" "
  rules[1]: AtRule[27,48] name="else-mixin" name[28,38] block[39,48]
    prelude: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@if (true) {
}
@else-mixin {
}

```

## prints {"mode":"minify"}: code

```
@if (true){}@else-mixin{}
```

## prints {"mode":"copy"}: code

```

      @if(true) {
      } @else-mixin {
      }
    
```
