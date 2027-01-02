## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] num[23,24] +/-[25,26] num[27,28] ,[28,29] name[30,31] =[32,33] string[34,37|35,36]="s" +/-[38,39] num[40,41] ,[41,42] name[43,44] =[45,46] +/-[47,48] num[48,49] ,[49,50] name[51,52] =[53,54] num[55,57]=1n +/-[58,59] num[60,62]=2n ,[62,63] name[64,65] =[66,67] num[68,70]=1n +/-[71,72] num[73,74] ,[74,75] name[76,77] =[78,79] `[80,81] template[81,81] ${[81,83] +/-[83,84] num[84,85] }[85,86] template[86,86] ${[86,88] string[88,91|89,90]="x" }[91,92] template[92,92] `[92,93] ,[93,94] name[95,96] =[97,98] typeof[99,105] name[106,107] +/-[108,109] string[110,112|111,111]="" ,[112,113] name[114,115] =[116,117] !/~[118,119] name[119,120] +/-[121,122] num[123,124] ,[124,125] name[126,127] =[128,129] ([130,131] name[131,132] ,[132,133] num[134,135] )[135,136] *[137,138] num[139,140] ,[140,141] name[142,143] =[144,145] num[146,147] +/-[148,149] string[150,153|151,152]="2" ,[153,154] name[155,156] =[157,158] regexp[159,162|160,161]=/r/ +/-[163,164] string[165,167|166,166]="" ,[167,168] name[169,170] =[171,172] num[173,175]=1n <</>>/>>>[176,179] num[180,182]=1n ,[182,183] name[184,185] =[186,187] +/-[188,189] ([189,190] name[190,191] ?[192,193] num[194,195] :[196,197] num[198,199] )[199,200] ,[200,201] name[202,203] =[204,205] ([206,207] name[207,208] =[209,210] num[211,212] )[212,213] +/-[214,215] num[216,217] ,[217,218] name[219,220] =[221,222] ([223,224] name[224,225] ||[226,228] string[229,231|230,230]="" )[231,232] +/-[233,234] num[235,236] ,[236,237] name[238,239] =[240,241] num[242,243] +/-[244,245] ++/--[246,248] name[248,249] ;[249,250] }[251,252] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body: FunctionDeclaration[0,252]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,252]
      body: VariableDeclaration[15,250] kind="var"
        declarations[0]: VariableDeclarator[19,28]
          id: Identifier[19,20] name="p"
          init: BinaryExpression[23,28] operator="+"
            left: Literal[23,24] value=1 raw="1"
            right: Literal[27,28] value=2 raw="2"
        declarations[1]: VariableDeclarator[30,41]
          id: Identifier[30,31] name="q"
          init: BinaryExpression[34,41] operator="+"
            left: Literal[34,37] value="s" raw="\"s\""
            right: Literal[40,41] value=1 raw="1"
        declarations[2]: VariableDeclarator[43,49]
          id: Identifier[43,44] name="r"
          init: UnaryExpression[47,49] prefix operator="-"
            argument: Literal[48,49] value=1 raw="1"
        declarations[3]: VariableDeclarator[51,62]
          id: Identifier[51,52] name="s"
          init: BinaryExpression[55,62] operator="+"
            left: Literal[55,57] value=1n raw="1n"
            right: Literal[60,62] value=2n raw="2n"
        declarations[4]: VariableDeclarator[64,74]
          id: Identifier[64,65] name="t"
          init: BinaryExpression[68,74] operator="+"
            left: Literal[68,70] value=1n raw="1n"
            right: Literal[73,74] value=1 raw="1"
        declarations[5]: VariableDeclarator[76,93]
          id: Identifier[76,77] name="u"
          init: TemplateLiteral[80,93]
            quasis[0]: TemplateElement[81,81] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[86,86] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[92,92] value={"raw":"","cooked":""} tail
            expressions[0]: UnaryExpression[83,85] prefix operator="-"
              argument: Literal[84,85] value=1 raw="1"
            expressions[1]: Literal[88,91] value="x" raw="\"x\""
        declarations[6]: VariableDeclarator[95,112]
          id: Identifier[95,96] name="v"
          init: BinaryExpression[99,112] operator="+"
            left: UnaryExpression[99,107] prefix operator="typeof"
              argument: Identifier[106,107] name="a"
            right: Literal[110,112] raw="\"\""
        declarations[7]: VariableDeclarator[114,124]
          id: Identifier[114,115] name="w"
          init: BinaryExpression[118,124] operator="+"
            left: UnaryExpression[118,120] prefix operator="!"
              argument: Identifier[119,120] name="a"
            right: Literal[123,124] value=1 raw="1"
        declarations[8]: VariableDeclarator[126,140]
          id: Identifier[126,127] name="x"
          init: BinaryExpression[130,140] operator="*"
            left: SequenceExpression[131,135]
              expressions[0]: Identifier[131,132] name="a"
              expressions[1]: Literal[134,135] value=1 raw="1"
            right: Literal[139,140] value=2 raw="2"
        declarations[9]: VariableDeclarator[142,153]
          id: Identifier[142,143] name="y"
          init: BinaryExpression[146,153] operator="-"
            left: Literal[146,147] value=1 raw="1"
            right: Literal[150,153] value="2" raw="\"2\""
        declarations[10]: VariableDeclarator[155,167]
          id: Identifier[155,156] name="z"
          init: BinaryExpression[159,167] operator="+"
            left: Literal[159,162] raw="/r/"
            right: Literal[165,167] raw="\"\""
        declarations[11]: VariableDeclarator[169,182]
          id: Identifier[169,170] name="k"
          init: BinaryExpression[173,182] operator=">>>"
            left: Literal[173,175] value=1n raw="1n"
            right: Literal[180,182] value=1n raw="1n"
        declarations[12]: VariableDeclarator[184,200]
          id: Identifier[184,185] name="m"
          init: UnaryExpression[188,200] prefix operator="-"
            argument: ConditionalExpression[190,199]
              test: Identifier[190,191] name="a"
              consequent: Literal[194,195] value=1 raw="1"
              alternate: Literal[198,199] value=2 raw="2"
        declarations[13]: VariableDeclarator[202,217]
          id: Identifier[202,203] name="n"
          init: BinaryExpression[206,217] operator="+"
            left: AssignmentExpression[207,212] operator="="
              left: Identifier[207,208] name="a"
              right: Literal[211,212] value=1 raw="1"
            right: Literal[216,217] value=1 raw="1"
        declarations[14]: VariableDeclarator[219,236]
          id: Identifier[219,220] name="o"
          init: BinaryExpression[223,236] operator="+"
            left: LogicalExpression[224,231] operator="||"
              left: Identifier[224,225] name="a"
              right: Literal[229,231] raw="\"\""
            right: Literal[235,236] value=1 raw="1"
        declarations[15]: VariableDeclarator[238,249]
          id: Identifier[238,239] name="l"
          init: BinaryExpression[242,249] operator="+"
            left: Literal[242,243] value=1 raw="1"
            right: UpdateExpression[246,249] prefix operator="++"
              argument: Identifier[248,249] name="a"
```

## prints {"mode":"beautify"}: code

```
function g(a) {
  var p = 1 + 2,
  q = "s" + 1,
  r = -1,
  s = 1n + 2n,
  t = 1n + 1,
  u = `${-1}${"x"}`,
  v = typeof a + "",
  w = !a + 1,
  x = (a, 1) * 2,
  y = 1 - "2",
  z = /r/ + "",
  k = 1n >>> 1n,
  m = -(a ? 1 : 2),
  n = (a = 1) + 1,
  o = (a || "") + 1,
  l = 1 + ++a;
}
```

## prints {"mode":"minify"}: code

```
function g(a){var p=1+2,q="s"+1,r=-1,s=1n+2n,t=1n+1,u=`${-1}${"x"}`,v=typeof a+"",w=!a+1,x=(a,1)*2,y=1-"2",z=/r/+"",k=1n>>>1n,m=-(a?1:2),n=(a=1)+1,o=(a||"")+1,l=1+ ++a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(a){1n+1,1n>>>1n,((a=1)||"")+1,1+ ++a}
```

## prints {"mode":"copy"}: code

```
function g(a){ var p = 1 + 2, q = "s" + 1, r = -1, s = 1n + 2n, t = 1n + 1, u = `${-1}${"x"}`, v = typeof a + "", w = !a + 1, x = (a, 1) * 2, y = 1 - "2", z = /r/ + "", k = 1n >>> 1n, m = -(a ? 1 : 2), n = (a = 1) + 1, o = (a || "") + 1, l = 1 + ++a; }
```
