## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] left-parenthesis[10,11] ident[11,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,26] at-keyword[26,31|27,31] whitespace[31,32] function[32,35|32,34] ident[35,39] right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,49] right-curly-bracket[49,50] whitespace[50,52] at-keyword[52,57|53,57] whitespace[57,58] left-curly-bracket[58,59] whitespace[59,66] right-curly-bracket[66,67] whitespace[67,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: AtRule[7,19] name="if" name[8,10] block[17,19]
    prelude[0]: SimpleBlock[10,16] value="("
      value: Ident[11,15] value="true"
    prelude[1]: Whitespace[16,17] value=" "
  rules[1]: AtRule[26,50] name="else" name[27,31] block[41,50]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Function[32,40] name="if" name[32,34]
      value: Ident[35,39] value="true"
    prelude[2]: Whitespace[40,41] value=" "
  rules[2]: AtRule[52,67] name="else" name[53,57] block[58,67]
    prelude: Whitespace[57,58] value=" "
```

## prints {"mode":"beautify"}: code

```
@if (true) {
}
@else if(true) {
}
@else {
}

```

## prints {"mode":"minify"}: code

```
@if (true){}@else if(true){}@else{}
```

## prints {"mode":"copy"}: code

```

      @if(true) {}
      @else if(true) {
      }  @else {
      }
    
```
