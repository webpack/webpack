## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,25] ,[25,26] name[27,31] )[31,32] {[33,34] return[36,42] name[43,47] &[48,49] ([50,51] ([51,52] name[52,57] </>/<=/>=[58,60] num[61,62] ?[63,64] num[65,66] :[67,68] num[69,70] )[70,71] |[72,73] ([74,75] name[75,78] </>/<=/>=[79,81] num[82,83] ?[84,85] num[86,87] :[88,89] num[90,91] )[91,92] )[92,93] ;[93,94] }[95,96] name[97,104] .[104,105] name[105,108] ([108,109] name[109,114] ([114,115] num[115,116] ,[116,117] num[118,119] ,[119,120] num[121,122] )[122,123] ,[123,124] name[125,130] ([130,131] num[131,132] ,[132,133] num[134,135] ,[135,136] num[137,138] )[138,139] ,[139,140] name[141,146] ([146,147] +/-[147,148] num[148,149] ,[149,150] num[151,152] ,[152,153] num[154,155] )[155,156] )[156,157] ;[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: FunctionDeclaration[0,96]
    id: Identifier[9,14] name="flags"
    params[0]: Identifier[15,20] name="start"
    params[1]: Identifier[22,25] name="end"
    params[2]: Identifier[27,31] name="mask"
    body: BlockStatement[33,96]
      body: ReturnStatement[36,94]
        argument: BinaryExpression[43,93] operator="&"
          left: Identifier[43,47] name="mask"
          right: BinaryExpression[51,92] operator="|"
            left: ConditionalExpression[52,70]
              test: BinaryExpression[52,62] operator="<="
                left: Identifier[52,57] name="start"
                right: Literal[61,62] value=0 raw="0"
              consequent: Literal[65,66] value=1 raw="1"
              alternate: Literal[69,70] value=0 raw="0"
            right: ConditionalExpression[75,91]
              test: BinaryExpression[75,83] operator=">="
                left: Identifier[75,78] name="end"
                right: Literal[82,83] value=4 raw="4"
              consequent: Literal[86,87] value=2 raw="2"
              alternate: Literal[90,91] value=0 raw="0"
  body[1]: ExpressionStatement[97,158]
    expression: CallExpression[97,157]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments[0]: CallExpression[109,123]
        callee: Identifier[109,114] name="flags"
        arguments[0]: Literal[115,116] value=0 raw="0"
        arguments[1]: Literal[118,119] value=5 raw="5"
        arguments[2]: Literal[121,122] value=3 raw="3"
      arguments[1]: CallExpression[125,139]
        callee: Identifier[125,130] name="flags"
        arguments[0]: Literal[131,132] value=1 raw="1"
        arguments[1]: Literal[134,135] value=3 raw="3"
        arguments[2]: Literal[137,138] value=1 raw="1"
      arguments[2]: CallExpression[141,156]
        callee: Identifier[141,146] name="flags"
        arguments[0]: UnaryExpression[147,149] prefix operator="-"
          argument: Literal[148,149] value=1 raw="1"
        arguments[1]: Literal[151,152] value=5 raw="5"
        arguments[2]: Literal[154,155] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function flags(start, end, mask) {
  return mask & ((start <= 0 ? 1 : 0) | (end >= 4 ? 2 : 0));
}
console.log(flags(0, 5, 3), flags(1, 3, 1), flags(-1, 5, 2));
```

## prints {"mode":"minify"}: code

```
function flags(start,end,mask){return mask&((start<=0?1:0)|(end>=4?2:0))}console.log(flags(0,5,3),flags(1,3,1),flags(-1,5,2));
```

## prints {"mode":"minify","compress":{},"module":false,"mangle":false}: code

```
function flags(start,end,mask){return mask&(start<=0|(end>=4?2:0))}console.log(flags(0,5,3),flags(1,3,1),flags(-1,5,2));
```

## prints {"mode":"copy"}: code

```
function flags(start, end, mask) {
	return mask & ((start <= 0 ? 1 : 0) | (end >= 4 ? 2 : 0));
}
console.log(flags(0, 5, 3), flags(1, 3, 1), flags(-1, 5, 2));

```

## prints {"mode":"minify","compress":{"defaults":false,"dead_code":true},"module":false,"mangle":false}: code

```
function flags(start,end,mask){return mask&((start<=0?1:0)|(end>=4?2:0))}console.log(flags(0,5,3),flags(1,3,1),flags(-1,5,2));
```
