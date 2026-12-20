## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] name[6,7] =[8,9] num[10,11] )[11,12] ,[12,13] ([14,15] name[15,18] =[19,20] name[21,24] .[24,25] name[25,31] )[31,32] ;[32,33] name[34,35] </>/<=/>=[36,37] name[38,41] ;[41,42] name[43,44] ++/--[44,46] )[46,47] {[48,49] name[52,59] .[59,60] name[60,63] ([63,64] name[64,67] [[67,68] name[68,69] ][69,70] )[70,71] }[72,73] for[75,78] ([79,80] name[80,81] =[82,83] num[84,85] ,[85,86] name[87,90] =[91,92] name[93,96] .[96,97] name[97,103] ;[103,104] name[105,106] </>/<=/>=[107,108] name[109,112] ;[112,113] name[114,115] ++/--[115,117] )[117,118] {[119,120] name[123,130] .[130,131] name[131,134] ([134,135] name[135,138] [[138,139] name[139,140] ][140,141] )[141,142] }[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: ForStatement[0,73]
    init: SequenceExpression[5,32]
      expressions[0]: AssignmentExpression[6,11] operator="="
        left: Identifier[6,7] name="i"
        right: Literal[10,11] value=0 raw="0"
      expressions[1]: AssignmentExpression[15,31] operator="="
        left: Identifier[15,18] name="len"
        right: MemberExpression[21,31]
          object: Identifier[21,24] name="arr"
          property: Identifier[25,31] name="length"
    test: BinaryExpression[34,41] operator="<"
      left: Identifier[34,35] name="i"
      right: Identifier[38,41] name="len"
    update: UpdateExpression[43,46] operator="++"
      argument: Identifier[43,44] name="i"
    body: BlockStatement[48,73]
      body: ExpressionStatement[52,71]
        expression: CallExpression[52,71]
          callee: MemberExpression[52,63]
            object: Identifier[52,59] name="console"
            property: Identifier[60,63] name="log"
          arguments: MemberExpression[64,70] computed
            object: Identifier[64,67] name="arr"
            property: Identifier[68,69] name="i"
  body[1]: ForStatement[75,144]
    init: SequenceExpression[80,103]
      expressions[0]: AssignmentExpression[80,85] operator="="
        left: Identifier[80,81] name="i"
        right: Literal[84,85] value=0 raw="0"
      expressions[1]: AssignmentExpression[87,103] operator="="
        left: Identifier[87,90] name="len"
        right: MemberExpression[93,103]
          object: Identifier[93,96] name="arr"
          property: Identifier[97,103] name="length"
    test: BinaryExpression[105,112] operator="<"
      left: Identifier[105,106] name="i"
      right: Identifier[109,112] name="len"
    update: UpdateExpression[114,117] operator="++"
      argument: Identifier[114,115] name="i"
    body: BlockStatement[119,144]
      body: ExpressionStatement[123,142]
        expression: CallExpression[123,142]
          callee: MemberExpression[123,134]
            object: Identifier[123,130] name="console"
            property: Identifier[131,134] name="log"
          arguments: MemberExpression[135,141] computed
            object: Identifier[135,138] name="arr"
            property: Identifier[139,140] name="i"
```

## prints {"mode":"beautify"}: code

```
for (i = 0, len = arr.length; i < len; i++) {
  console.log(arr[i]);
}

for (i = 0, len = arr.length; i < len; i++) {
  console.log(arr[i]);
}
```

## prints {"mode":"minify"}: code

```
for(i=0,len=arr.length;i<len;i++){console.log(arr[i])}for(i=0,len=arr.length;i<len;i++){console.log(arr[i])}
```

## prints {"mode":"copy"}: code

```
for ((i = 0), (len = arr.length); i < len; i++) {
  console.log(arr[i])
}

for (i = 0, len = arr.length; i < len; i++) {
  console.log(arr[i])
}

```
