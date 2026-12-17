## tokenizes: tokens

```
try[0,3] {[3,4] name[4,10] .[10,11] name[11,28] ([28,29] )[29,30] }[30,31] catch[31,36] ([36,37] name[37,38] )[38,39] {[39,40] name[40,47] .[47,48] name[48,51] ([51,52] name[52,53] .[53,54] name[54,58] )[58,59] }[59,60] try[60,63] {[63,64] new[64,67] name[68,74] .[74,75] name[75,92] }[92,93] catch[93,98] ([98,99] name[99,100] )[100,101] {[101,102] name[102,109] .[109,110] name[110,113] ([113,114] name[114,115] .[115,116] name[116,120] )[120,121] }[121,122] name[122,129] .[129,130] name[130,133] ([133,134] name[134,140] .[140,141] name[141,158] .[158,159] name[159,167] ([167,168] )[168,169] ,[169,170] +/-[171,172] name[172,178] .[178,179] name[179,196] )[196,197] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: TryStatement[0,60]
    block: BlockStatement[3,31]
      body: ExpressionStatement[4,30]
        expression: CallExpression[4,30]
          callee: MemberExpression[4,28]
            object: Identifier[4,10] name="Number"
            property: Identifier[11,28] name="POSITIVE_INFINITY"
    handler: CatchClause[31,60]
      param: Identifier[37,38] name="e"
      body: BlockStatement[39,60]
        body: ExpressionStatement[40,59]
          expression: CallExpression[40,59]
            callee: MemberExpression[40,51]
              object: Identifier[40,47] name="console"
              property: Identifier[48,51] name="log"
            arguments: MemberExpression[52,58]
              object: Identifier[52,53] name="e"
              property: Identifier[54,58] name="name"
  body[1]: TryStatement[60,122]
    block: BlockStatement[63,93]
      body: ExpressionStatement[64,92]
        expression: NewExpression[64,92]
          callee: MemberExpression[68,92]
            object: Identifier[68,74] name="Number"
            property: Identifier[75,92] name="NEGATIVE_INFINITY"
    handler: CatchClause[93,122]
      param: Identifier[99,100] name="e"
      body: BlockStatement[101,122]
        body: ExpressionStatement[102,121]
          expression: CallExpression[102,121]
            callee: MemberExpression[102,113]
              object: Identifier[102,109] name="console"
              property: Identifier[110,113] name="log"
            arguments: MemberExpression[114,120]
              object: Identifier[114,115] name="e"
              property: Identifier[116,120] name="name"
  body[2]: ExpressionStatement[122,197]
    expression: CallExpression[122,197]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments[0]: CallExpression[134,169]
        callee: MemberExpression[134,167]
          object: MemberExpression[134,158]
            object: Identifier[134,140] name="Number"
            property: Identifier[141,158] name="POSITIVE_INFINITY"
          property: Identifier[159,167] name="toString"
      arguments[1]: UnaryExpression[171,196] prefix operator="-"
        argument: MemberExpression[172,196]
          object: Identifier[172,178] name="Number"
          property: Identifier[179,196] name="NEGATIVE_INFINITY"
```

## prints {"mode":"beautify"}: code

```
try {
  Number.POSITIVE_INFINITY();
} catch (e) {
  console.log(e.name);
}
try {
  new Number.NEGATIVE_INFINITY();
} catch (e) {
  console.log(e.name);
}
console.log(Number.POSITIVE_INFINITY.toString(), -Number.NEGATIVE_INFINITY);
```

## prints {"mode":"minify"}: code

```
try{Number.POSITIVE_INFINITY()}catch(e){console.log(e.name)}try{new Number.NEGATIVE_INFINITY}catch(e){console.log(e.name)}console.log(Number.POSITIVE_INFINITY.toString(),-Number.NEGATIVE_INFINITY);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
try{Number.POSITIVE_INFINITY()}catch(I){console.log(I.name)}try{new(-1/0)}catch(I){console.log(I.name)}console.log("Infinity",-(-1/0));
```

## prints {"mode":"copy"}: code

```
try{Number.POSITIVE_INFINITY()}catch(e){console.log(e.name)}try{new Number.NEGATIVE_INFINITY}catch(e){console.log(e.name)}console.log(Number.POSITIVE_INFINITY.toString(), -Number.NEGATIVE_INFINITY)
```
