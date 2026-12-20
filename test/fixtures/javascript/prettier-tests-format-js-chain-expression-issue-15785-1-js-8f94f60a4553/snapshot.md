## tokenizes: tokens

```
function[0,8] name[9,25] ([25,26] )[27,28] {[29,30] return[33,39] name[40,47] ([47,48] name[48,49] ?.[49,51] name[51,54] ([54,55] ([55,56] [[56,57] name[57,58] ,[58,59] name[60,61] ][61,62] )[62,63] =>[64,66] name[67,68] ?.[68,70] name[70,72] )[72,73] ,[73,74] name[75,76] ?.[76,78] name[78,81] ([81,82] ([82,83] [[83,84] name[84,85] ,[85,86] name[87,88] ][88,89] )[89,90] =>[91,93] name[94,95] ?.[95,97] name[97,99] )[99,100] )[100,101] ;[101,102] return[105,111] name[112,119] ([119,120] name[120,121] .[121,122] name[122,125] ([125,126] ([126,127] [[127,128] name[128,129] ,[129,130] name[131,132] ][132,133] )[133,134] =>[135,137] name[138,139] ?.[139,141] name[141,143] )[143,144] ,[144,145] name[146,147] .[147,148] name[148,151] ([151,152] ([152,153] [[153,154] name[154,155] ,[155,156] name[157,158] ][158,159] )[159,160] =>[161,163] name[164,165] ?.[165,167] name[167,169] )[169,170] )[170,171] ;[171,172] }[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body: FunctionDeclaration[0,174]
    id: Identifier[9,25] name="someFunctionName"
    body: BlockStatement[29,174]
      body[0]: ReturnStatement[33,102]
        argument: CallExpression[40,101]
          callee: Identifier[40,47] name="isEqual"
          arguments[0]: ChainExpression[48,73]
            expression: CallExpression[48,73]
              callee: MemberExpression[48,54] optional
                object: Identifier[48,49] name="a"
                property: Identifier[51,54] name="map"
              arguments: ArrowFunctionExpression[55,72] expression
                params: ArrayPattern[56,62]
                  elements[0]: Identifier[57,58] name="t"
                  elements[1]: Identifier[60,61] name="_"
                body: ChainExpression[67,72]
                  expression: MemberExpression[67,72] optional
                    object: Identifier[67,68] name="t"
                    property: Identifier[70,72] name="id"
          arguments[1]: ChainExpression[75,100]
            expression: CallExpression[75,100]
              callee: MemberExpression[75,81] optional
                object: Identifier[75,76] name="b"
                property: Identifier[78,81] name="map"
              arguments: ArrowFunctionExpression[82,99] expression
                params: ArrayPattern[83,89]
                  elements[0]: Identifier[84,85] name="t"
                  elements[1]: Identifier[87,88] name="_"
                body: ChainExpression[94,99]
                  expression: MemberExpression[94,99] optional
                    object: Identifier[94,95] name="t"
                    property: Identifier[97,99] name="id"
      body[1]: ReturnStatement[105,172]
        argument: CallExpression[112,171]
          callee: Identifier[112,119] name="isEqual"
          arguments[0]: CallExpression[120,144]
            callee: MemberExpression[120,125]
              object: Identifier[120,121] name="a"
              property: Identifier[122,125] name="map"
            arguments: ArrowFunctionExpression[126,143] expression
              params: ArrayPattern[127,133]
                elements[0]: Identifier[128,129] name="t"
                elements[1]: Identifier[131,132] name="_"
              body: ChainExpression[138,143]
                expression: MemberExpression[138,143] optional
                  object: Identifier[138,139] name="t"
                  property: Identifier[141,143] name="id"
          arguments[1]: CallExpression[146,170]
            callee: MemberExpression[146,151]
              object: Identifier[146,147] name="b"
              property: Identifier[148,151] name="map"
            arguments: ArrowFunctionExpression[152,169] expression
              params: ArrayPattern[153,159]
                elements[0]: Identifier[154,155] name="t"
                elements[1]: Identifier[157,158] name="_"
              body: ChainExpression[164,169]
                expression: MemberExpression[164,169] optional
                  object: Identifier[164,165] name="t"
                  property: Identifier[167,169] name="id"
```

## prints {"mode":"beautify"}: code

```
function someFunctionName() {
  return isEqual(a?.map(([t, _]) => t?.id), b?.map(([t, _]) => t?.id));
  return isEqual(a.map(([t, _]) => t?.id), b.map(([t, _]) => t?.id));
}
```

## prints {"mode":"minify"}: code

```
function someFunctionName(){return isEqual(a?.map(([t,_])=>t?.id),b?.map(([t,_])=>t?.id));return isEqual(a.map(([t,_])=>t?.id),b.map(([t,_])=>t?.id))}
```

## prints {"mode":"copy"}: code

```
function someFunctionName(
) {
  return isEqual(a?.map(([t, _]) => t?.id), b?.map(([t, _]) => t?.id));
  return isEqual(a.map(([t, _]) => t?.id), b.map(([t, _]) => t?.id));
}

```
