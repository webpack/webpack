## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,7] =>[7,9] name[9,10] +/-[10,11] num[11,12] ;[12,13] name[13,23] .[23,24] name[24,30] =[30,31] [[31,32] name[32,33] ([33,34] num[34,35] )[35,36] ,[36,37] name[37,38] ([38,39] num[39,40] )[40,41] ][41,42] ;[42,43] name[44,51] .[51,52] name[52,55] ([55,56] name[56,60] .[60,61] name[61,70] ([70,71] name[71,81] .[81,82] name[82,88] ,[88,89] ([90,91] name[91,94] ,[94,95] name[96,101] )[101,102] =>[103,105] typeof[106,112] name[113,118] ==/!=/===/!==[119,122] string[123,131|124,130]="number" ?[132,133] name[134,140] .[140,141] name[141,143] ([143,144] name[144,149] ,[149,150] +/-[151,152] num[152,153] )[153,154] ?[155,156] string[157,161|158,160]="-0" :[162,163] name[164,170] ([170,171] name[171,176] )[176,177] :[178,179] name[180,185] )[185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="f"
      init: ArrowFunctionExpression[6,12] expression
        params: Identifier[6,7] name="x"
        body: BinaryExpression[9,12] operator="+"
          left: Identifier[9,10] name="x"
          right: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[13,43]
    expression: AssignmentExpression[13,42] operator="="
      left: MemberExpression[13,30]
        object: Identifier[13,23] name="globalThis"
        property: Identifier[24,30] name="result"
      right: ArrayExpression[31,42]
        elements[0]: CallExpression[32,36]
          callee: Identifier[32,33] name="f"
          arguments: Literal[34,35] value=2 raw="2"
        elements[1]: CallExpression[37,41]
          callee: Identifier[37,38] name="f"
          arguments: Literal[39,40] value=2 raw="2"
  body[2]: ExpressionStatement[44,188]
    expression: CallExpression[44,187]
      callee: MemberExpression[44,55]
        object: Identifier[44,51] name="console"
        property: Identifier[52,55] name="log"
      arguments: CallExpression[56,186]
        callee: MemberExpression[56,70]
          object: Identifier[56,60] name="JSON"
          property: Identifier[61,70] name="stringify"
        arguments[0]: MemberExpression[71,88]
          object: Identifier[71,81] name="globalThis"
          property: Identifier[82,88] name="result"
        arguments[1]: ArrowFunctionExpression[90,185] expression
          params[0]: Identifier[91,94] name="key"
          params[1]: Identifier[96,101] name="value"
          body: ConditionalExpression[106,185]
            test: BinaryExpression[106,131] operator="==="
              left: UnaryExpression[106,118] prefix operator="typeof"
                argument: Identifier[113,118] name="value"
              right: Literal[123,131] value="number" raw="\"number\""
            consequent: ConditionalExpression[134,177]
              test: CallExpression[134,154]
                callee: MemberExpression[134,143]
                  object: Identifier[134,140] name="Object"
                  property: Identifier[141,143] name="is"
                arguments[0]: Identifier[144,149] name="value"
                arguments[1]: UnaryExpression[151,153] prefix operator="-"
                  argument: Literal[152,153] value=0 raw="0"
              consequent: Literal[157,161] value="-0" raw="\"-0\""
              alternate: CallExpression[164,177]
                callee: Identifier[164,170] name="String"
                arguments: Identifier[171,176] name="value"
            alternate: Identifier[180,185] name="value"
```

## prints {"mode":"beautify"}: code

```
var f = (x) => x + 1;
globalThis.result = [f(2), f(2)];
console.log(
  JSON.stringify(
    globalThis.result,
    (key, value) => typeof value === "number" ? Object.is(
      value,
      -0
    ) ? "-0" : String(value) : value
  )
);
```

## prints {"mode":"minify"}: code

```
var f=x=>x+1;globalThis.result=[f(2),f(2)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":false},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
var f=x=>x+1;globalThis.result=[f(2),f(2)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
var f=x=>x+1;globalThis.result=[f(2),f(2)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
