## tokenizes: tokens

```
try[0,3] {[3,4] name[4,11] .[11,12] name[12,15] ([15,16] name[16,22] ([22,23] name[23,30] )[30,31] )[31,32] }[32,33] catch[33,38] ([38,39] name[39,40] )[40,41] {[41,42] name[42,49] .[49,50] name[50,53] ([53,54] name[54,55] .[55,56] name[56,60] )[60,61] }[61,62] try[62,65] {[65,66] name[66,73] .[73,74] name[74,77] ([77,78] name[78,84] ([84,85] name[85,86] )[86,87] )[87,88] ;[88,89] name[89,92] name[93,94] =[94,95] num[95,96] }[96,97] catch[97,102] ([102,103] name[103,104] )[104,105] {[105,106] name[106,113] .[113,114] name[114,117] ([117,118] name[118,119] .[119,120] name[120,124] )[124,125] }[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: TryStatement[0,62]
    block: BlockStatement[3,33]
      body: ExpressionStatement[4,32]
        expression: CallExpression[4,32]
          callee: MemberExpression[4,15]
            object: Identifier[4,11] name="console"
            property: Identifier[12,15] name="log"
          arguments: CallExpression[16,31]
            callee: Identifier[16,22] name="Number"
            arguments: Identifier[23,30] name="missing"
    handler: CatchClause[33,62]
      param: Identifier[39,40] name="e"
      body: BlockStatement[41,62]
        body: ExpressionStatement[42,61]
          expression: CallExpression[42,61]
            callee: MemberExpression[42,53]
              object: Identifier[42,49] name="console"
              property: Identifier[50,53] name="log"
            arguments: MemberExpression[54,60]
              object: Identifier[54,55] name="e"
              property: Identifier[56,60] name="name"
  body[1]: TryStatement[62,126]
    block: BlockStatement[65,97]
      body[0]: ExpressionStatement[66,89]
        expression: CallExpression[66,88]
          callee: MemberExpression[66,77]
            object: Identifier[66,73] name="console"
            property: Identifier[74,77] name="log"
          arguments: CallExpression[78,87]
            callee: Identifier[78,84] name="Number"
            arguments: Identifier[85,86] name="x"
      body[1]: VariableDeclaration[89,96] kind="let"
        declarations: VariableDeclarator[93,96]
          id: Identifier[93,94] name="x"
          init: Literal[95,96] value=1 raw="1"
    handler: CatchClause[97,126]
      param: Identifier[103,104] name="e"
      body: BlockStatement[105,126]
        body: ExpressionStatement[106,125]
          expression: CallExpression[106,125]
            callee: MemberExpression[106,117]
              object: Identifier[106,113] name="console"
              property: Identifier[114,117] name="log"
            arguments: MemberExpression[118,124]
              object: Identifier[118,119] name="e"
              property: Identifier[120,124] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  console.log(Number(missing));
} catch (e) {
  console.log(e.name);
}
try {
  console.log(Number(x));
  let x = 1;
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{console.log(Number(missing))}catch(e){console.log(e.name)}try{console.log(Number(x));let x=1}catch(e){console.log(e.name)}
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
try{console.log(+missing)}catch(e){console.log(e.name)}try{console.log(+x);let x=1}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{console.log(Number(missing))}catch(e){console.log(e.name)}try{console.log(Number(x));let x=1}catch(e){console.log(e.name)}

```
