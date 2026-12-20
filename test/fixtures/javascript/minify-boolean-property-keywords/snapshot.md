## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] {[20,21] true[22,26] :[26,27] true[28,32] ,[32,33] false[34,39] :[39,40] false[41,46] ,[46,47] name[48,53] :[53,54] true[55,59] }[60,61] ;[61,62] name[63,70] .[70,71] name[71,74] ([74,75] name[75,81] .[81,82] true[82,86] ,[86,87] name[88,94] .[94,95] false[95,100] ,[100,101] name[102,108] .[108,109] name[109,114] )[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: ExpressionStatement[0,62]
    expression: AssignmentExpression[0,61] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="result"
      right: ObjectExpression[20,61]
        properties[0]: Property[22,32] kind="init"
          key: Identifier[22,26] name="true"
          value: Literal[28,32] value=true raw="true"
        properties[1]: Property[34,46] kind="init"
          key: Identifier[34,39] name="false"
          value: Literal[41,46] value=false raw="false"
        properties[2]: Property[48,59] kind="init"
          key: Identifier[48,53] name="other"
          value: Literal[55,59] value=true raw="true"
  body[1]: ExpressionStatement[63,116]
    expression: CallExpression[63,115]
      callee: MemberExpression[63,74]
        object: Identifier[63,70] name="console"
        property: Identifier[71,74] name="log"
      arguments[0]: MemberExpression[75,86]
        object: Identifier[75,81] name="result"
        property: Identifier[82,86] name="true"
      arguments[1]: MemberExpression[88,100]
        object: Identifier[88,94] name="result"
        property: Identifier[95,100] name="false"
      arguments[2]: MemberExpression[102,114]
        object: Identifier[102,108] name="result"
        property: Identifier[109,114] name="other"
```

## prints {"mode":"beautify"}: code

```
globalThis.result = { true: true, false: false, other: true };
console.log(result.true, result.false, result.other);
```

## prints {"mode":"minify"}: code

```
globalThis.result={true:true,false:false,other:true};console.log(result.true,result.false,result.other);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
globalThis.result={true:true,false:false,other:!0},console.log(result.true,result.false,result.other);
```

## prints {"mode":"copy"}: code

```
globalThis.result = { true: true, false: false, other: true };
console.log(result.true, result.false, result.other);

```
