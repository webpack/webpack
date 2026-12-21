## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] **[10,12] name[13,16] ;[16,17] var[26,29] name[30,31] =[32,33] num[34,36] **[37,39] +/-[40,41] num[41,42] ;[42,43] var[52,55] name[56,57] =[58,59] num[60,62] **[63,65] +/-[66,67] num[67,68] ;[68,69] var[78,81] name[82,83] =[84,85] name[86,89] **[90,92] num[93,94] ;[94,95] var[104,107] name[108,109] =[110,111] num[112,113] **[114,116] name[117,125] ;[125,126] var[135,138] name[139,140] =[141,142] num[143,144] **[145,147] +/-[148,149] name[149,157] ;[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="a"
      init: BinaryExpression[8,16] operator="**"
        left: Literal[8,9] value=5 raw="5"
        right: Identifier[13,16] name="NaN"
  body[1]: VariableDeclaration[26,43] kind="var"
    declarations: VariableDeclarator[30,42]
      id: Identifier[30,31] name="b"
      init: BinaryExpression[34,42] operator="**"
        left: Literal[34,36] value=42 raw="42"
        right: UnaryExpression[40,42] prefix operator="+"
          argument: Literal[41,42] value=0 raw="0"
  body[2]: VariableDeclaration[52,69] kind="var"
    declarations: VariableDeclarator[56,68]
      id: Identifier[56,57] name="c"
      init: BinaryExpression[60,68] operator="**"
        left: Literal[60,62] value=42 raw="42"
        right: UnaryExpression[66,68] prefix operator="-"
          argument: Literal[67,68] value=0 raw="0"
  body[3]: VariableDeclaration[78,95] kind="var"
    declarations: VariableDeclarator[82,94]
      id: Identifier[82,83] name="d"
      init: BinaryExpression[86,94] operator="**"
        left: Identifier[86,89] name="NaN"
        right: Literal[93,94] value=1 raw="1"
  body[4]: VariableDeclaration[104,126] kind="var"
    declarations: VariableDeclarator[108,125]
      id: Identifier[108,109] name="e"
      init: BinaryExpression[112,125] operator="**"
        left: Literal[112,113] value=2 raw="2"
        right: Identifier[117,125] name="Infinity"
  body[5]: VariableDeclaration[135,158] kind="var"
    declarations: VariableDeclarator[139,157]
      id: Identifier[139,140] name="f"
      init: BinaryExpression[143,157] operator="**"
        left: Literal[143,144] value=2 raw="2"
        right: UnaryExpression[148,157] prefix operator="-"
          argument: Identifier[149,157] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
var a = 5 ** NaN;
var b = 42 ** +0;
var c = 42 ** -0;
var d = NaN ** 1;
var e = 2 ** Infinity;
var f = 2 ** -Infinity;
```

## prints {"mode":"minify"}: code

```
var a=5**NaN;var b=42**+0;var c=42**-0;var d=NaN**1;var e=2**Infinity;var f=2**-Infinity;
```

## prints {"compress":{"defaults":false},"mangle":false,"mode":"minify"}: code

```
var a=NaN,b=1,c=1,d=NaN,e=1/0,f=0;
```

## prints {"mode":"copy"}: code

```
var a = 5 ** NaN;
        var b = 42 ** +0;
        var c = 42 ** -0;
        var d = NaN ** 1;
        var e = 2 ** Infinity;
        var f = 2 ** -Infinity;

```
