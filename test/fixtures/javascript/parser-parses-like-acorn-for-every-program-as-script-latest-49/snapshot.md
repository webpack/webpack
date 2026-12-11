## tokenizes: tokens

```
var[0,3] name[4,12]="abc" =[13,14] num[15,16] ;[16,17] var[18,21] name[22,28]="b" =[29,30] num[31,32] ;[32,33] var[34,37] name[38,39] =[40,41] num[42,43] ;[43,44] var[45,48] name[49,58]="𝓑" =[59,60] num[61,62] ;[62,63] var[64,67] name[68,69] =[70,71] num[72,73] ;[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,12] name="abc"
      init: Literal[15,16] value=1 raw="1"
  body[1]: VariableDeclaration[18,33] kind="var"
    declarations: VariableDeclarator[22,32]
      id: Identifier[22,28] name="b"
      init: Literal[31,32] value=2 raw="2"
  body[2]: VariableDeclaration[34,44] kind="var"
    declarations: VariableDeclarator[38,43]
      id: Identifier[38,39] name="℮"
      init: Literal[42,43] value=3 raw="3"
  body[3]: VariableDeclaration[45,63] kind="var"
    declarations: VariableDeclarator[49,62]
      id: Identifier[49,58] name="𝓑"
      init: Literal[61,62] value=4 raw="4"
  body[4]: VariableDeclaration[64,74] kind="var"
    declarations: VariableDeclarator[68,73]
      id: Identifier[68,69] name="゛"
      init: Literal[72,73] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
var abc = 1;
var b = 2;
var ℮ = 3;
var 𝓑 = 4;
var ゛ = 5;
```

## prints {"mode":"minify"}: code

```
var abc=1;var b=2;var ℮=3;var 𝓑=4;var ゛=5;
```

## prints {"mode":"copy"}: code

```
var \u0061bc = 1; var \u{62} = 2; var ℮ = 3; var \u{1d4d1} = 4; var ゛ = 5;
```
