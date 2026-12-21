## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] +/-[9,10] num[10,11] )[11,12] **[13,15] ([16,17] num[17,20] )[20,21] ;[21,22] var[31,34] name[35,36] =[37,38] num[39,46] **[47,49] num[50,58] ;[58,59] var[68,71] name[72,73] =[74,75] ([76,77] +/-[77,78] num[78,85] )[85,86] **[87,89] num[90,98] ;[98,99] var[108,111] name[112,113] =[114,115] num[116,117] **[118,120] ([121,122] +/-[122,123] num[123,124] )[124,125] ;[125,126] var[135,138] name[139,140] =[141,142] num[143,146]=2 **[147,149] +/-[150,151] num[151,152] ;[152,153] var[162,165] name[166,167] =[168,169] num[170,173]=2 **[174,176] ([177,178] num[178,179] +/-[180,181] num[182,183] )[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="g"
      init: BinaryExpression[8,21] operator="**"
        left: UnaryExpression[9,11] prefix operator="-"
          argument: Literal[10,11] value=7 raw="7"
        right: Literal[17,20] value=0.5 raw="0.5"
  body[1]: VariableDeclaration[31,59] kind="var"
    declarations: VariableDeclarator[35,58]
      id: Identifier[35,36] name="h"
      init: BinaryExpression[39,58] operator="**"
        left: Literal[39,46] value=2324334 raw="2324334"
        right: Literal[50,58] value=34343443 raw="34343443"
  body[2]: VariableDeclaration[68,99] kind="var"
    declarations: VariableDeclarator[72,98]
      id: Identifier[72,73] name="i"
      init: BinaryExpression[76,98] operator="**"
        left: UnaryExpression[77,85] prefix operator="-"
          argument: Literal[78,85] value=2324334 raw="2324334"
        right: Literal[90,98] value=34343443 raw="34343443"
  body[3]: VariableDeclaration[108,126] kind="var"
    declarations: VariableDeclarator[112,125]
      id: Identifier[112,113] name="j"
      init: BinaryExpression[116,125] operator="**"
        left: Literal[116,117] value=2 raw="2"
        right: UnaryExpression[122,124] prefix operator="-"
          argument: Literal[123,124] value=3 raw="3"
  body[4]: VariableDeclaration[135,153] kind="var"
    declarations: VariableDeclarator[139,152]
      id: Identifier[139,140] name="k"
      init: BinaryExpression[143,152] operator="**"
        left: Literal[143,146] value=2 raw="2.0"
        right: UnaryExpression[150,152] prefix operator="-"
          argument: Literal[151,152] value=3 raw="3"
  body[5]: VariableDeclaration[162,185] kind="var"
    declarations: VariableDeclarator[166,184]
      id: Identifier[166,167] name="l"
      init: BinaryExpression[170,184] operator="**"
        left: Literal[170,173] value=2 raw="2.0"
        right: BinaryExpression[178,183] operator="-"
          left: Literal[178,179] value=5 raw="5"
          right: Literal[182,183] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
var g = (-7) ** .5;
var h = 2324334 ** 34343443;
var i = (-2324334) ** 34343443;
var j = 2 ** -3;
var k = 2 ** -3;
var l = 2 ** (5 - 7);
```

## prints {"mode":"minify"}: code

```
var g=(-7)**.5;var h=2324334**34343443;var i=(-2324334)**34343443;var j=2**-3;var k=2**-3;var l=2**(5-7);
```

## prints {"compress":{"defaults":false},"mangle":false,"mode":"minify"}: code

```
var g=NaN,h=1/0,i=-1/0,j=.125,k=.125,l=.25;
```

## prints {"mode":"copy"}: code

```
var g = (-7) ** (0.5);
        var h = 2324334 ** 34343443;
        var i = (-2324334) ** 34343443;
        var j = 2 ** (-3);
        var k = 2.0 ** -3;
        var l = 2.0 ** (5 - 7);

```
