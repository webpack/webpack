## tokenizes: tokens

```
try[0,3] {[4,5] name[7,14] .[14,15] name[15,18] ([18,19] [[19,20] [[20,21] num[21,22] ,[22,23] num[24,25] ][25,26] ,[26,27] ,[28,29] [[30,31] num[31,32] ,[32,33] num[34,35] ][35,36] ][36,37] [[37,38] num[38,39] ][39,40] [[40,41] num[41,42] ][42,43] +/-[44,45] num[46,47] )[47,48] ;[48,49] }[50,51] catch[52,57] ([58,59] name[59,64] )[64,65] {[66,67] name[69,76] .[76,77] name[77,80] ([80,81] name[81,86] .[86,87] name[87,91] )[91,92] ;[92,93] }[94,95] try[96,99] {[100,101] name[103,110] .[110,111] name[111,114] ([114,115] [[115,116] num[116,117] ,[117,118] ,[119,120] num[121,122] ][122,123] [[123,124] num[124,125] ][125,126] .[126,127] name[127,128] )[128,129] ;[129,130] }[131,132] catch[133,138] ([139,140] name[140,145] )[145,146] {[147,148] name[150,157] .[157,158] name[158,161] ([161,162] name[162,167] .[167,168] name[168,172] )[172,173] ;[173,174] }[175,176] name[177,184] .[184,185] name[185,188] ([188,189] [[189,190] num[190,191] ,[191,192] ,[193,194] num[195,196] ][196,197] [[197,198] num[198,199] ][199,200] ,[200,201] [[202,203] ,[203,204] num[205,206] ][206,207] [[207,208] num[208,209] ][209,210] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: TryStatement[0,95]
    block: BlockStatement[4,51]
      body: ExpressionStatement[7,49]
        expression: CallExpression[7,48]
          callee: MemberExpression[7,18]
            object: Identifier[7,14] name="console"
            property: Identifier[15,18] name="log"
          arguments: BinaryExpression[19,47] operator="+"
            left: MemberExpression[19,43] computed
              object: MemberExpression[19,40] computed
                object: ArrayExpression[19,37]
                  elements[0]: ArrayExpression[20,26]
                    elements[0]: Literal[21,22] value=1 raw="1"
                    elements[1]: Literal[24,25] value=2 raw="2"
                  elements[1]: null
                  elements[2]: ArrayExpression[30,36]
                    elements[0]: Literal[31,32] value=3 raw="3"
                    elements[1]: Literal[34,35] value=4 raw="4"
                property: Literal[38,39] value=1 raw="1"
              property: Literal[41,42] value=1 raw="1"
            right: Literal[46,47] value=1 raw="1"
    handler: CatchClause[52,95]
      param: Identifier[59,64] name="error"
      body: BlockStatement[66,95]
        body: ExpressionStatement[69,93]
          expression: CallExpression[69,92]
            callee: MemberExpression[69,80]
              object: Identifier[69,76] name="console"
              property: Identifier[77,80] name="log"
            arguments: MemberExpression[81,91]
              object: Identifier[81,86] name="error"
              property: Identifier[87,91] name="name"
  body[1]: TryStatement[96,176]
    block: BlockStatement[100,132]
      body: ExpressionStatement[103,130]
        expression: CallExpression[103,129]
          callee: MemberExpression[103,114]
            object: Identifier[103,110] name="console"
            property: Identifier[111,114] name="log"
          arguments: MemberExpression[115,128]
            object: MemberExpression[115,126] computed
              object: ArrayExpression[115,123]
                elements[0]: Literal[116,117] value=1 raw="1"
                elements[1]: null
                elements[2]: Literal[121,122] value=3 raw="3"
              property: Literal[124,125] value=1 raw="1"
            property: Identifier[127,128] name="x"
    handler: CatchClause[133,176]
      param: Identifier[140,145] name="error"
      body: BlockStatement[147,176]
        body: ExpressionStatement[150,174]
          expression: CallExpression[150,173]
            callee: MemberExpression[150,161]
              object: Identifier[150,157] name="console"
              property: Identifier[158,161] name="log"
            arguments: MemberExpression[162,172]
              object: Identifier[162,167] name="error"
              property: Identifier[168,172] name="name"
  body[2]: ExpressionStatement[177,212]
    expression: CallExpression[177,211]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments[0]: MemberExpression[189,200] computed
        object: ArrayExpression[189,197]
          elements[0]: Literal[190,191] value=1 raw="1"
          elements[1]: null
          elements[2]: Literal[195,196] value=3 raw="3"
        property: Literal[198,199] value=1 raw="1"
      arguments[1]: MemberExpression[202,210] computed
        object: ArrayExpression[202,207]
          elements[0]: null
          elements[1]: Literal[205,206] value=1 raw="1"
        property: Literal[208,209] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
try {
  console.log([[1, 2], , [3, 4]][1][1] + 1);
} catch (error) {
  console.log(error.name);
}
try {
  console.log([1, , 3][1].x);
} catch (error) {
  console.log(error.name);
}
console.log([1, , 3][1], [, 1][0]);
```

## prints {"mode":"minify"}: code

```
try{console.log([[1,2],,[3,4]][1][1]+1)}catch(error){console.log(error.name)}try{console.log([1,,3][1].x)}catch(error){console.log(error.name)}console.log([1,,3][1],[,1][0]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{console.log((void 0)[1]+1)}catch(error){console.log(error.name)}try{console.log((void 0).x)}catch(error){console.log(error.name)}console.log(void 0,void 0);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
try{console.log((void 0)[1]+1)}catch(o){console.log(o.name)}try{console.log((void 0).x)}catch(o){console.log(o.name)}console.log(void 0,void 0);
```

## prints {"mode":"copy"}: code

```
try {
	console.log([[1, 2], , [3, 4]][1][1] + 1);
} catch (error) {
	console.log(error.name);
}
try {
	console.log([1, , 3][1].x);
} catch (error) {
	console.log(error.name);
}
console.log([1, , 3][1], [, 1][0]);

```
