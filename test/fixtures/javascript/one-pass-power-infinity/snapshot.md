## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] **[14,16] num[17,21] ,[21,22] name[24,32] =[33,34] ([35,36] +/-[36,37] num[37,38] )[38,39] **[40,42] num[43,47] ,[47,48] name[50,55] =[56,57] num[58,59] **[60,62] ([63,64] num[64,65] /[66,67] num[68,69] )[69,70] ;[70,71] var[72,75] name[76,83] =[84,85] name[86,91] /[92,93] num[94,95] **[96,98] num[99,103] ;[103,104] var[105,108] name[109,116] =[117,118] +/-[119,120] ([120,121] num[121,122] **[123,125] num[126,130] )[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,150] ,[150,151] name[152,160] ,[160,161] name[162,167] ,[167,168] name[169,176] ,[176,177] name[178,185] ,[185,186] [[187,188] num[188,189] **[190,192] num[193,197] ][197,198] )[198,199] ;[199,200] name[201,208] .[208,209] name[209,212] ([212,213] name[213,217] .[217,218] name[218,224] ([224,225] )[225,226] </>/<=/>=[227,228] num[229,230] ?[231,232] num[233,234] **[235,237] num[238,242] :[243,244] num[245,246] ,[246,247] num[248,249] **[250,252] +/-[253,254] num[254,256] )[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="var"
    declarations[0]: VariableDeclarator[4,21]
      id: Identifier[4,9] name="large"
      init: BinaryExpression[12,21] operator="**"
        left: Literal[12,13] value=2 raw="2"
        right: Literal[17,21] value=1024 raw="1024"
    declarations[1]: VariableDeclarator[24,47]
      id: Identifier[24,32] name="negative"
      init: BinaryExpression[35,47] operator="**"
        left: UnaryExpression[36,38] prefix operator="-"
          argument: Literal[37,38] value=2 raw="2"
        right: Literal[43,47] value=1025 raw="1025"
    declarations[2]: VariableDeclarator[50,70]
      id: Identifier[50,55] name="power"
      init: BinaryExpression[58,70] operator="**"
        left: Literal[58,59] value=2 raw="2"
        right: BinaryExpression[64,69] operator="/"
          left: Literal[64,65] value=1 raw="1"
          right: Literal[68,69] value=0 raw="0"
  body[1]: VariableDeclaration[72,104] kind="var"
    declarations: VariableDeclarator[76,103]
      id: Identifier[76,83] name="divided"
      init: BinaryExpression[86,103] operator="/"
        left: Identifier[86,91] name="large"
        right: BinaryExpression[94,103] operator="**"
          left: Literal[94,95] value=2 raw="2"
          right: Literal[99,103] value=1024 raw="1024"
  body[2]: VariableDeclaration[105,132] kind="var"
    declarations: VariableDeclarator[109,131]
      id: Identifier[109,116] name="negated"
      init: UnaryExpression[119,131] prefix operator="-"
        argument: BinaryExpression[121,130] operator="**"
          left: Literal[121,122] value=2 raw="2"
          right: Literal[126,130] value=1024 raw="1024"
  body[3]: ExpressionStatement[133,200]
    expression: CallExpression[133,199]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments[0]: Identifier[145,150] name="large"
      arguments[1]: Identifier[152,160] name="negative"
      arguments[2]: Identifier[162,167] name="power"
      arguments[3]: Identifier[169,176] name="divided"
      arguments[4]: Identifier[178,185] name="negated"
      arguments[5]: ArrayExpression[187,198]
        elements: BinaryExpression[188,197] operator="**"
          left: Literal[188,189] value=2 raw="2"
          right: Literal[193,197] value=1024 raw="1024"
  body[4]: ExpressionStatement[201,258]
    expression: CallExpression[201,257]
      callee: MemberExpression[201,212]
        object: Identifier[201,208] name="console"
        property: Identifier[209,212] name="log"
      arguments[0]: ConditionalExpression[213,246]
        test: BinaryExpression[213,230] operator="<"
          left: CallExpression[213,226]
            callee: MemberExpression[213,224]
              object: Identifier[213,217] name="Math"
              property: Identifier[218,224] name="random"
          right: Literal[229,230] value=2 raw="2"
        consequent: BinaryExpression[233,242] operator="**"
          left: Literal[233,234] value=2 raw="2"
          right: Literal[238,242] value=1024 raw="1024"
        alternate: Literal[245,246] value=0 raw="0"
      arguments[1]: BinaryExpression[248,256] operator="**"
        left: Literal[248,249] value=3 raw="3"
        right: UnaryExpression[253,256] prefix operator="-"
          argument: Literal[254,256] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
var large = 2 ** 1024, negative = (-2) ** 1025, power = 2 ** (1 / 0);
var divided = large / 2 ** 1024;
var negated = -(2 ** 1024);
console.log(large, negative, power, divided, negated, [2 ** 1024]);
console.log(Math.random() < 2 ? 2 ** 1024 : 0, 3 ** -10);
```

## prints {"mode":"minify"}: code

```
var large=2**1024,negative=(-2)**1025,power=2**(1/0);var divided=large/2**1024;var negated=-(2**1024);console.log(large,negative,power,divided,negated,[2**1024]);console.log(Math.random()<2?2**1024:0,3**-10);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var large=1/0;console.log(large,-1/0,1/0,large/2**1024,-(2**1024),[1/0]),console.log(Math.random()<2?1/0:0,3**-10);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var large=1/0,negative=-1/0,power=1/0,divided=large/2**1024,negated=-(2**1024);console.log(large,negative,power,divided,negated,[1/0]),console.log(Math.random()<2?1/0:0,3**-10);
```

## prints {"mode":"copy"}: code

```
var large = 2 ** 1024,
	negative = (-2) ** 1025,
	power = 2 ** (1 / 0);
var divided = large / 2 ** 1024;
var negated = -(2 ** 1024);
console.log(large, negative, power, divided, negated, [2 ** 1024]);
console.log(Math.random() < 2 ? 2 ** 1024 : 0, 3 ** -10);

```
