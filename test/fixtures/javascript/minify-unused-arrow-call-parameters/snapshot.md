## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] ([20,21] ([21,22] name[22,26] ,[26,27] name[28,33] )[33,34] =>[35,37] {[38,39] name[41,48] .[48,49] name[49,52] ([52,53] name[53,57] +/-[58,59] name[60,65] )[65,66] ;[66,67] }[68,69] )[69,70] ([70,71] )[71,72] ;[72,73] name[74,81] .[81,82] name[82,85] ([85,86] name[86,96] .[96,97] name[97,103] )[103,104] ;[104,105] delete[106,112] name[113,123] .[123,124] name[124,130] ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: ExpressionStatement[0,73]
    expression: AssignmentExpression[0,72] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="result"
      right: CallExpression[20,72]
        callee: ArrowFunctionExpression[21,69]
          params[0]: Identifier[22,26] name="left"
          params[1]: Identifier[28,33] name="right"
          body: BlockStatement[38,69]
            body: ExpressionStatement[41,67]
              expression: CallExpression[41,66]
                callee: MemberExpression[41,52]
                  object: Identifier[41,48] name="console"
                  property: Identifier[49,52] name="log"
                arguments: BinaryExpression[53,65] operator="+"
                  left: Identifier[53,57] name="left"
                  right: Identifier[60,65] name="right"
  body[1]: ExpressionStatement[74,105]
    expression: CallExpression[74,104]
      callee: MemberExpression[74,85]
        object: Identifier[74,81] name="console"
        property: Identifier[82,85] name="log"
      arguments: MemberExpression[86,103]
        object: Identifier[86,96] name="globalThis"
        property: Identifier[97,103] name="result"
  body[2]: ExpressionStatement[106,131]
    expression: UnaryExpression[106,130] prefix operator="delete"
      argument: MemberExpression[113,130]
        object: Identifier[113,123] name="globalThis"
        property: Identifier[124,130] name="result"
```

## prints {"mode":"beautify"}: code

```
globalThis.result =
  (
    (left, right) => {
      console.log(left + right);
    }
  )();
console.log(globalThis.result);
delete globalThis.result;
```

## prints {"mode":"minify"}: code

```
globalThis.result=((left,right)=>{console.log(left+right)})();console.log(globalThis.result);delete globalThis.result;
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
globalThis.result=void console.log(NaN),console.log(globalThis.result),delete globalThis.result;
```

## prints {"mode":"copy"}: code

```
globalThis.result = ((left, right) => {
	console.log(left + right);
})();
console.log(globalThis.result);
delete globalThis.result;

```
