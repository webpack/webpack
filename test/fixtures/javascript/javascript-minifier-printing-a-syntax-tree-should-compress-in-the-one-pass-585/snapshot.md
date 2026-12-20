## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] =[17,18] name[18,19] ?[19,20] name[20,21] ([21,22] name[22,23] ,[23,24] name[24,25] )[25,26] :[26,27] name[27,28] ([28,29] name[29,30] ,[30,31] name[31,32] )[32,33] ;[33,34] name[34,35] =[35,36] name[36,37] ==/!=/===/!==[37,40] num[40,41] ?[41,42] name[42,43] ([43,44] name[44,45] )[45,46] :[46,47] name[47,48] ([48,49] name[49,50] )[50,51] ;[51,52] name[52,53] =[53,54] name[54,55] ?[55,56] name[56,57] ([57,58] ...[58,61] name[61,62] )[62,63] :[63,64] name[64,65] ([65,66] ...[66,69] name[69,70] )[70,71] ;[71,72] name[72,73] =[73,74] name[74,75] ([75,76] )[76,77] ?[77,78] name[78,79] ([79,80] num[80,81] )[81,82] :[82,83] name[83,84] ([84,85] num[85,86] )[86,87] ;[87,88] name[88,89] =[89,90] name[90,91] ?[91,92] name[92,93] ([93,94] num[94,95] ,[95,96] num[96,97] )[97,98] :[98,99] name[99,100] ([100,101] num[101,102] ,[102,103] num[103,104] )[104,105] ;[105,106] name[106,107] ?[107,108] name[108,109] ([109,110] name[110,111] ([111,112] )[112,113] ,[113,114] num[114,115] )[115,116] :[116,117] name[117,118] ([118,119] name[119,120] ([120,121] )[121,122] ,[122,123] num[123,124] )[124,125] ;[125,126] name[126,127] =[127,128] name[128,129] ?[129,130] name[130,131] ([131,132] name[132,133] =[133,134] num[134,135] )[135,136] :[136,137] name[137,138] ([138,139] name[139,140] )[140,141] ;[141,142] name[142,143] =[143,144] name[144,145] ?[145,146] name[146,147] ([147,148] ([148,149] name[149,150] ,[150,151] name[151,152] )[152,153] )[153,154] :[154,155] name[155,156] ([156,157] name[157,158] )[158,159] }[159,160] name[160,161] =[161,162] name[162,163] ?[163,164] name[164,165] ([165,166] num[166,167] )[167,168] :[168,169] name[169,170] ([170,171] num[171,172] )[172,173] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: FunctionDeclaration[0,160]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,160]
      body[0]: ExpressionStatement[16,34]
        expression: AssignmentExpression[16,33] operator="="
          left: Identifier[16,17] name="x"
          right: ConditionalExpression[18,33]
            test: Identifier[18,19] name="a"
            consequent: CallExpression[20,26]
              callee: Identifier[20,21] name="b"
              arguments[0]: Identifier[22,23] name="c"
              arguments[1]: Identifier[24,25] name="d"
            alternate: CallExpression[27,33]
              callee: Identifier[27,28] name="b"
              arguments[0]: Identifier[29,30] name="e"
              arguments[1]: Identifier[31,32] name="d"
      body[1]: ExpressionStatement[34,52]
        expression: AssignmentExpression[34,51] operator="="
          left: Identifier[34,35] name="x"
          right: ConditionalExpression[36,51]
            test: BinaryExpression[36,41] operator="==="
              left: Identifier[36,37] name="a"
              right: Literal[40,41] value=0 raw="0"
            consequent: CallExpression[42,46]
              callee: Identifier[42,43] name="b"
              arguments: Identifier[44,45] name="c"
            alternate: CallExpression[47,51]
              callee: Identifier[47,48] name="b"
              arguments: Identifier[49,50] name="e"
      body[2]: ExpressionStatement[52,72]
        expression: AssignmentExpression[52,71] operator="="
          left: Identifier[52,53] name="x"
          right: ConditionalExpression[54,71]
            test: Identifier[54,55] name="a"
            consequent: CallExpression[56,63]
              callee: Identifier[56,57] name="b"
              arguments: SpreadElement[58,62]
                argument: Identifier[61,62] name="c"
            alternate: CallExpression[64,71]
              callee: Identifier[64,65] name="b"
              arguments: SpreadElement[66,70]
                argument: Identifier[69,70] name="e"
      body[3]: ExpressionStatement[72,88]
        expression: AssignmentExpression[72,87] operator="="
          left: Identifier[72,73] name="x"
          right: ConditionalExpression[74,87]
            test: CallExpression[74,77]
              callee: Identifier[74,75] name="a"
            consequent: CallExpression[78,82]
              callee: Identifier[78,79] name="b"
              arguments: Literal[80,81] value=1 raw="1"
            alternate: CallExpression[83,87]
              callee: Identifier[83,84] name="b"
              arguments: Literal[85,86] value=2 raw="2"
      body[4]: ExpressionStatement[88,106]
        expression: AssignmentExpression[88,105] operator="="
          left: Identifier[88,89] name="x"
          right: ConditionalExpression[90,105]
            test: Identifier[90,91] name="a"
            consequent: CallExpression[92,98]
              callee: Identifier[92,93] name="b"
              arguments[0]: Literal[94,95] value=1 raw="1"
              arguments[1]: Literal[96,97] value=2 raw="2"
            alternate: CallExpression[99,105]
              callee: Identifier[99,100] name="b"
              arguments[0]: Literal[101,102] value=3 raw="3"
              arguments[1]: Literal[103,104] value=4 raw="4"
      body[5]: ExpressionStatement[106,126]
        expression: ConditionalExpression[106,125]
          test: Identifier[106,107] name="a"
          consequent: CallExpression[108,116]
            callee: Identifier[108,109] name="b"
            arguments[0]: CallExpression[110,113]
              callee: Identifier[110,111] name="g"
            arguments[1]: Literal[114,115] value=1 raw="1"
          alternate: CallExpression[117,125]
            callee: Identifier[117,118] name="b"
            arguments[0]: CallExpression[119,122]
              callee: Identifier[119,120] name="g"
            arguments[1]: Literal[123,124] value=2 raw="2"
      body[6]: ExpressionStatement[126,142]
        expression: AssignmentExpression[126,141] operator="="
          left: Identifier[126,127] name="x"
          right: ConditionalExpression[128,141]
            test: Identifier[128,129] name="a"
            consequent: CallExpression[130,136]
              callee: Identifier[130,131] name="b"
              arguments: AssignmentExpression[132,135] operator="="
                left: Identifier[132,133] name="c"
                right: Literal[134,135] value=1 raw="1"
            alternate: CallExpression[137,141]
              callee: Identifier[137,138] name="b"
              arguments: Identifier[139,140] name="e"
      body[7]: ExpressionStatement[142,159]
        expression: AssignmentExpression[142,159] operator="="
          left: Identifier[142,143] name="x"
          right: ConditionalExpression[144,159]
            test: Identifier[144,145] name="a"
            consequent: CallExpression[146,154]
              callee: Identifier[146,147] name="b"
              arguments: SequenceExpression[149,152]
                expressions[0]: Identifier[149,150] name="c"
                expressions[1]: Identifier[151,152] name="d"
            alternate: CallExpression[155,159]
              callee: Identifier[155,156] name="b"
              arguments: Identifier[157,158] name="e"
  body[1]: ExpressionStatement[160,173]
    expression: AssignmentExpression[160,173] operator="="
      left: Identifier[160,161] name="x"
      right: ConditionalExpression[162,173]
        test: Identifier[162,163] name="a"
        consequent: CallExpression[164,168]
          callee: Identifier[164,165] name="f"
          arguments: Literal[166,167] value=1 raw="1"
        alternate: CallExpression[169,173]
          callee: Identifier[169,170] name="f"
          arguments: Literal[171,172] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  x = a ? b(c, d) : b(e, d);
  x = a === 0 ? b(c) : b(e);
  x = a ? b(...c) : b(...e);
  x = a() ? b(1) : b(2);
  x = a ? b(1, 2) : b(3, 4);
  a ? b(g(), 1) : b(g(), 2);
  x = a ? b(c = 1) : b(e);
  x = a ? b((c, d)) : b(e);
}
x = a ? f(1) : f(2);
```

## prints {"mode":"minify"}: code

```
function f(a,b){x=a?b(c,d):b(e,d);x=a===0?b(c):b(e);x=a?b(...c):b(...e);x=a()?b(1):b(2);x=a?b(1,2):b(3,4);a?b(g(),1):b(g(),2);x=a?b(c=1):b(e);x=a?b((c,d)):b(e)}x=a?f(1):f(2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a,b){x=b(a?c:e,d),x=b(a===0?c:e),x=b(...a?c:e),x=a()?b(1):b(2),x=a?b(1,2):b(3,4),a?b(g(),1):b(g(),2),x=b(a?c=1:e),x=b(a?(c,d):e)}x=a?f(1):f(2);
```

## prints {"mode":"copy"}: code

```
function f(a,b){x=a?b(c,d):b(e,d);x=a===0?b(c):b(e);x=a?b(...c):b(...e);x=a()?b(1):b(2);x=a?b(1,2):b(3,4);a?b(g(),1):b(g(),2);x=a?b(c=1):b(e);x=a?b((c,d)):b(e)}x=a?f(1):f(2)
```
