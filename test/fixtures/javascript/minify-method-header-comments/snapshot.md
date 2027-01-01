## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] return[21,27] {[28,29] name[30,35] ([35,36] )[36,37] comment[38,48|40,46|38,40]/* {[49,50] return[51,57] [[58,59] num[59,60] ][60,61] ;[61,62] }[63,64] }[65,66] ;[66,67] }[68,69] function[70,78] name[79,84] ([84,85] )[85,86] {[87,88] return[90,96] {[97,98] name[99,104] ([104,105] comment[105,115|107,113|105,107]/* name[116,117] ,[117,118] name[119,120] )[120,121] {[122,123] return[124,130] name[131,132] +/-[133,134] name[135,136] ;[136,137] }[138,139] }[140,141] ;[141,142] }[143,144] name[145,152] .[152,153] name[153,156] ([156,157] name[157,163] ([163,164] )[164,165] .[165,166] name[166,171] ([171,172] )[172,173] ,[173,174] name[175,180] ([180,181] )[181,182] .[182,183] name[183,188] ([188,189] num[189,190] ,[190,191] num[192,193] )[193,194] )[194,195] ;[195,196] name[197,204] .[204,205] name[205,208] ([208,209] {[209,210] name[211,216] ([216,217] comment[217,224|219,224|217,219]// )[225,226] {[227,228] return[229,235] num[236,237] ;[237,238] }[239,240] }[241,242] .[242,243] name[243,248] .[248,249] name[249,255] )[255,256] ;[256,257] end=258
```

## parses: tree

```
Program[0,258] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,15] name="listed"
    body: BlockStatement[18,69]
      body: ReturnStatement[21,67]
        argument: ObjectExpression[28,66]
          properties: Property[30,64] method kind="init"
            key: Identifier[30,35] name="value"
            value: FunctionExpression[35,64]
              body: BlockStatement[49,64]
                body: ReturnStatement[51,62]
                  argument: ArrayExpression[58,61]
                    elements: Literal[59,60] value=3 raw="3"
  body[1]: FunctionDeclaration[70,144]
    id: Identifier[79,84] name="added"
    body: BlockStatement[87,144]
      body: ReturnStatement[90,142]
        argument: ObjectExpression[97,141]
          properties: Property[99,139] method kind="init"
            key: Identifier[99,104] name="value"
            value: FunctionExpression[104,139]
              params[0]: Identifier[116,117] name="a"
              params[1]: Identifier[119,120] name="b"
              body: BlockStatement[122,139]
                body: ReturnStatement[124,137]
                  argument: BinaryExpression[131,136] operator="+"
                    left: Identifier[131,132] name="a"
                    right: Identifier[135,136] name="b"
  body[2]: ExpressionStatement[145,196]
    expression: CallExpression[145,195]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments[0]: CallExpression[157,173]
        callee: MemberExpression[157,171]
          object: CallExpression[157,165]
            callee: Identifier[157,163] name="listed"
          property: Identifier[166,171] name="value"
      arguments[1]: CallExpression[175,194]
        callee: MemberExpression[175,188]
          object: CallExpression[175,182]
            callee: Identifier[175,180] name="added"
          property: Identifier[183,188] name="value"
        arguments[0]: Literal[189,190] value=1 raw="1"
        arguments[1]: Literal[192,193] value=2 raw="2"
  body[3]: ExpressionStatement[197,257]
    expression: CallExpression[197,256]
      callee: MemberExpression[197,208]
        object: Identifier[197,204] name="console"
        property: Identifier[205,208] name="log"
      arguments: MemberExpression[209,255]
        object: MemberExpression[209,248]
          object: ObjectExpression[209,242]
            properties: Property[211,240] method kind="init"
              key: Identifier[211,216] name="value"
              value: FunctionExpression[216,240]
                body: BlockStatement[227,240]
                  body: ReturnStatement[229,238]
                    argument: Literal[236,237] value=5 raw="5"
          property: Identifier[243,248] name="value"
        property: Identifier[249,255] name="length"
```

## prints {"mode":"beautify"}: code

```
function listed() {
  return {
    value() {
      return [3];
    },
  };
}
function added() {
  return {
    value(a, b) {
      return a + b;
    },
  };
}
console.log(listed().value(), added().value(1, 2));
console.log(
  {
    value() {
      return 5;
    },
  }.value
    .length
);
```

## prints {"mode":"minify"}: code

```
function listed(){return{value(){return[3]}}}function added(){return{value(a,b){return a+b}}}console.log(listed().value(),added().value(1,2));console.log({value(){return 5}}.value.length);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
console.log([3],{value(a,b){return a+b}}.value(1,2)),console.log({value:()=>5}.value.length);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"format":{"comments":"all"}}: code

```
// note
console.log({value(){return[3]}}.value(),{value(/* note */a,b){return a+b}}.value(1,2)),console.log({value(){return 5}}.value.length);
```

## prints {"mode":"copy"}: code

```
function listed() {
	return { value() /* note */ { return [3]; } };
}
function added() {
	return { value(/* note */ a, b) { return a + b; } };
}
console.log(listed().value(), added().value(1, 2));
console.log({ value(// note
) { return 5; } }.value.length);

```
