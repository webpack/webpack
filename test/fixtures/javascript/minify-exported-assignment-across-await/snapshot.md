## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] }[14,15] ;[15,16] export[17,23] name[24,29] function[30,38] name[39,48] ([48,49] name[49,53] )[53,54] {[55,56] name[58,63] name[64,68] ?[69,70] name[71,77] .[77,78] name[78,83] =[84,85] num[86,87] :[88,89] name[90,96] .[96,97] name[97,102] =[103,104] num[105,106] ;[106,107] }[108,109] export[110,116] name[117,122] function[123,131] name[132,140] ([140,141] name[141,145] )[145,146] {[147,148] var[150,153] name[154,159] =[160,161] {[162,163] }[163,164] ;[164,165] name[167,172] name[173,177] ?[178,179] name[180,185] .[185,186] name[186,191] =[192,193] num[194,195] :[196,197] name[198,203] .[203,204] name[204,209] =[210,211] num[212,213] ;[213,214] return[216,222] name[223,228] .[228,229] name[229,234] ;[234,235] }[236,237] name[238,243] name[244,253] ([253,254] true[254,258] )[258,259] ;[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,279] .[279,280] name[280,285] ,[285,286] name[287,292] name[293,301] ([301,302] false[302,307] )[307,308] )[308,309] ;[309,310] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="shared"
      init: ObjectExpression[13,15]
  body[1]: ExportNamedDeclaration[17,109]
    declaration: FunctionDeclaration[24,109] async
      id: Identifier[39,48] name="setShared"
      params: Identifier[49,53] name="test"
      body: BlockStatement[55,109]
        body: ExpressionStatement[58,107]
          expression: ConditionalExpression[58,106]
            test: AwaitExpression[58,68]
              argument: Identifier[64,68] name="test"
            consequent: AssignmentExpression[71,87] operator="="
              left: MemberExpression[71,83]
                object: Identifier[71,77] name="shared"
                property: Identifier[78,83] name="value"
              right: Literal[86,87] value=0 raw="0"
            alternate: AssignmentExpression[90,106] operator="="
              left: MemberExpression[90,102]
                object: Identifier[90,96] name="shared"
                property: Identifier[97,102] name="value"
              right: Literal[105,106] value=1 raw="1"
  body[2]: ExportNamedDeclaration[110,237]
    declaration: FunctionDeclaration[117,237] async
      id: Identifier[132,140] name="setLocal"
      params: Identifier[141,145] name="test"
      body: BlockStatement[147,237]
        body[0]: VariableDeclaration[150,165] kind="var"
          declarations: VariableDeclarator[154,164]
            id: Identifier[154,159] name="local"
            init: ObjectExpression[162,164]
        body[1]: ExpressionStatement[167,214]
          expression: ConditionalExpression[167,213]
            test: AwaitExpression[167,177]
              argument: Identifier[173,177] name="test"
            consequent: AssignmentExpression[180,195] operator="="
              left: MemberExpression[180,191]
                object: Identifier[180,185] name="local"
                property: Identifier[186,191] name="value"
              right: Literal[194,195] value=0 raw="0"
            alternate: AssignmentExpression[198,213] operator="="
              left: MemberExpression[198,209]
                object: Identifier[198,203] name="local"
                property: Identifier[204,209] name="value"
              right: Literal[212,213] value=1 raw="1"
        body[2]: ReturnStatement[216,235]
          argument: MemberExpression[223,234]
            object: Identifier[223,228] name="local"
            property: Identifier[229,234] name="value"
  body[3]: ExpressionStatement[238,260]
    expression: AwaitExpression[238,259]
      argument: CallExpression[244,259]
        callee: Identifier[244,253] name="setShared"
        arguments: Literal[254,258] value=true raw="true"
  body[4]: ExpressionStatement[261,310]
    expression: CallExpression[261,309]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments[0]: MemberExpression[273,285]
        object: Identifier[273,279] name="shared"
        property: Identifier[280,285] name="value"
      arguments[1]: AwaitExpression[287,308]
        argument: CallExpression[293,308]
          callee: Identifier[293,301] name="setLocal"
          arguments: Literal[302,307] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
var shared = {};
export async function setShared(test) {
  await test ? shared.value = 0 : shared.value = 1;
}
export async function setLocal(test) {
  var local = {};
  await test ? local.value = 0 : local.value = 1;
  return local.value;
}
await setShared(true);
console.log(shared.value, await setLocal(false));
```

## prints {"mode":"minify"}: code

```
var shared={};export async function setShared(test){await test?shared.value=0:shared.value=1}export async function setLocal(test){var local={};await test?local.value=0:local.value=1;return local.value}await setShared(true);console.log(shared.value,await setLocal(false));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"module":true}: code

```
var shared={};export async function setShared(test){await test?shared.value=0:shared.value=1}export async function setLocal(test){var local={};return await test?local.value=0:local.value=1,local.value}await setShared(!0),console.log(shared.value,await setLocal(!1));
```

## prints {"mode":"copy"}: code

```
var shared = {};
export async function setShared(test) {
	await test ? shared.value = 0 : shared.value = 1;
}
export async function setLocal(test) {
	var local = {};
	await test ? local.value = 0 : local.value = 1;
	return local.value;
}
await setShared(true);
console.log(shared.value, await setLocal(false));

```
