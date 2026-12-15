## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] left-parenthesis[10,11] ident[11,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,27] at-keyword[27,32|28,32] whitespace[32,33] function[33,36|33,35] ident[36,40] right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] whitespace[44,52] at-keyword[52,57|53,57] whitespace[57,58] left-curly-bracket[58,59] right-curly-bracket[59,60] whitespace[60,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[7,19] name="if" name[8,10] block[17,19]
    prelude[0]: SimpleBlock[10,16] value="("
      value: Ident[11,15] value="true"
    prelude[1]: Whitespace[16,17] value=" "
  rules[1]: AtRule[27,44] name="else" name[28,32] block[42,44]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: Function[33,41] name="if" name[33,35]
      value: Ident[36,40] value="true"
    prelude[2]: Whitespace[41,42] value=" "
  rules[2]: AtRule[52,60] name="else" name[53,57] block[58,60]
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

      @else if(true) {}

      @else {}
    
```
