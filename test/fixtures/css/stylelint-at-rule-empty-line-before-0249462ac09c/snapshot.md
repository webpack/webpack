## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] left-parenthesis[10,11] ident[11,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,25] right-curly-bracket[25,26] whitespace[26,34] at-keyword[34,39|35,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,48] right-curly-bracket[48,49] whitespace[49,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[7,26] name="if" name[8,10] block[17,26]
    prelude[0]: SimpleBlock[10,16] value="("
      value: Ident[11,15] value="true"
    prelude[1]: Whitespace[16,17] value=" "
  rules[1]: AtRule[34,49] name="else" name[35,39] block[40,49]
    prelude: Whitespace[39,40] value=" "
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
      }

      @else {
      }
    
```
