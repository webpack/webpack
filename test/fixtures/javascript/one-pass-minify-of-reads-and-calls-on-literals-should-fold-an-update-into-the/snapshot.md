## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] _=[15,17] num[17,18] ;[18,19] name[19,20] _=[20,22] num[22,23] ;[23,24] return[24,30] name[31,32] }[32,33] function[33,41] name[42,43] ([43,44] name[44,45] )[45,46] {[46,47] name[47,48] ++/--[48,50] ;[50,51] return[51,57] name[58,59] }[59,60] function[60,68] name[69,70] ([70,71] name[71,72] )[72,73] {[73,74] name[74,75] ++/--[75,77] ;[77,78] throw[78,83] name[84,85] }[85,86] function[86,94] name[95,96] ([96,97] name[97,98] )[98,99] {[99,100] var[100,103] name[104,105] =[105,106] name[106,107] ++/--[107,109] ;[109,110] return[110,116] name[117,118] **[118,120] num[120,121] }[121,122] function[122,130] name[131,132] ([132,133] name[133,134] )[134,135] {[135,136] name[136,137] _=[137,139] name[139,140] ([140,141] )[141,142] ;[142,143] return[143,149] name[150,151] }[151,152] function[152,160] name[161,162] ([162,163] name[163,164] )[164,165] {[165,166] name[166,167] ++/--[167,169] ;[169,170] return[170,176] name[177,178] +/-[178,179] num[179,180] }[180,181] function[181,189] name[190,191] ([191,192] )[192,193] {[193,194] const[194,199] name[200,201] =[201,202] num[202,203] ;[203,204] name[204,205] _=[205,207] num[207,208] ;[208,209] return[209,215] name[216,217] }[217,218] function[218,226] name[227,228] ([228,229] name[229,230] )[230,231] {[231,232] with[232,236] ([236,237] name[237,238] )[238,239] name[239,240] _=[240,242] num[242,243] ;[243,244] return[244,250] name[251,252] }[252,253] end=253
```

## parses: tree

```
Program[0,253] sourceType="script"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[14,19]
        expression: AssignmentExpression[14,18] operator="+="
          left: Identifier[14,15] name="a"
          right: Literal[17,18] value=1 raw="1"
      body[1]: ExpressionStatement[19,24]
        expression: AssignmentExpression[19,23] operator="+="
          left: Identifier[19,20] name="a"
          right: Literal[22,23] value=2 raw="2"
      body[2]: ReturnStatement[24,32]
        argument: Identifier[31,32] name="a"
  body[1]: FunctionDeclaration[33,60]
    id: Identifier[42,43] name="h"
    params: Identifier[44,45] name="i"
    body: BlockStatement[46,60]
      body[0]: ExpressionStatement[47,51]
        expression: UpdateExpression[47,50] operator="++"
          argument: Identifier[47,48] name="i"
      body[1]: ReturnStatement[51,59]
        argument: Identifier[58,59] name="i"
  body[2]: FunctionDeclaration[60,86]
    id: Identifier[69,70] name="k"
    params: Identifier[71,72] name="i"
    body: BlockStatement[73,86]
      body[0]: ExpressionStatement[74,78]
        expression: UpdateExpression[74,77] operator="--"
          argument: Identifier[74,75] name="i"
      body[1]: ThrowStatement[78,85]
        argument: Identifier[84,85] name="i"
  body[3]: FunctionDeclaration[86,122]
    id: Identifier[95,96] name="l"
    params: Identifier[97,98] name="i"
    body: BlockStatement[99,122]
      body[0]: VariableDeclaration[100,110] kind="var"
        declarations: VariableDeclarator[104,109]
          id: Identifier[104,105] name="x"
          init: UpdateExpression[106,109] operator="++"
            argument: Identifier[106,107] name="i"
      body[1]: ReturnStatement[110,121]
        argument: BinaryExpression[117,121] operator="**"
          left: Identifier[117,118] name="x"
          right: Literal[120,121] value=2 raw="2"
  body[4]: FunctionDeclaration[122,152]
    id: Identifier[131,132] name="n"
    params: Identifier[133,134] name="a"
    body: BlockStatement[135,152]
      body[0]: ExpressionStatement[136,143]
        expression: AssignmentExpression[136,142] operator="+="
          left: Identifier[136,137] name="a"
          right: CallExpression[139,142]
            callee: Identifier[139,140] name="g"
      body[1]: ReturnStatement[143,151]
        argument: Identifier[150,151] name="a"
  body[5]: FunctionDeclaration[152,181]
    id: Identifier[161,162] name="p"
    params: Identifier[163,164] name="i"
    body: BlockStatement[165,181]
      body[0]: ExpressionStatement[166,170]
        expression: UpdateExpression[166,169] operator="++"
          argument: Identifier[166,167] name="i"
      body[1]: ReturnStatement[170,180]
        argument: BinaryExpression[177,180] operator="+"
          left: Identifier[177,178] name="i"
          right: Literal[179,180] value=1 raw="1"
  body[6]: FunctionDeclaration[181,218]
    id: Identifier[190,191] name="q"
    body: BlockStatement[193,218]
      body[0]: VariableDeclaration[194,204] kind="const"
        declarations: VariableDeclarator[200,203]
          id: Identifier[200,201] name="c"
          init: Literal[202,203] value=1 raw="1"
      body[1]: ExpressionStatement[204,209]
        expression: AssignmentExpression[204,208] operator="+="
          left: Identifier[204,205] name="c"
          right: Literal[207,208] value=1 raw="1"
      body[2]: ReturnStatement[209,217]
        argument: Identifier[216,217] name="c"
  body[7]: FunctionDeclaration[218,253]
    id: Identifier[227,228] name="r"
    params: Identifier[229,230] name="a"
    body: BlockStatement[231,253]
      body[0]: WithStatement[232,244]
        object: Identifier[237,238] name="o"
        body: ExpressionStatement[239,244]
          expression: AssignmentExpression[239,243] operator="+="
            left: Identifier[239,240] name="a"
            right: Literal[242,243] value=1 raw="1"
      body[1]: ReturnStatement[244,252]
        argument: Identifier[251,252] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:232)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return a+=1,a+=2}function h(i){return++i}function k(i){throw--i}function l(i){return i++**2}function n(a){return a+=g()}function p(i){return i++,i+1}function q(){const c=1;return c+=1,c}function r(a){with(o)a+=1;return a}
```
