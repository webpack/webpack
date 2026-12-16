## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] +/-[12,13] num[13,14] ;[14,15] name[15,25] .[25,26] name[26,32] =[32,33] [[33,34] name[34,35] ?.[35,37] ([37,38] num[38,39] )[39,40] ,[40,41] name[41,42] ?.[42,44] ([44,45] num[45,46] )[46,47] ][47,48] ;[48,49] name[50,57] .[57,58] name[58,61] ([61,62] name[62,66] .[66,67] name[67,76] ([76,77] name[77,87] .[87,88] name[88,94] ,[94,95] ([96,97] name[97,100] ,[100,101] name[102,107] )[107,108] =>[109,111] typeof[112,118] name[119,124] ==/!=/===/!==[125,128] string[129,137|130,136]="number" ?[138,139] name[140,146] .[146,147] name[147,149] ([149,150] name[150,155] ,[155,156] +/-[157,158] num[158,159] )[159,160] ?[161,162] string[163,167|164,166]="-0" :[168,169] name[170,176] ([176,177] name[177,182] )[182,183] :[184,185] name[186,191] )[191,192] )[192,193] ;[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,14] expression
        params: Identifier[8,9] name="x"
        body: BinaryExpression[11,14] operator="+"
          left: Identifier[11,12] name="x"
          right: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[15,49]
    expression: AssignmentExpression[15,48] operator="="
      left: MemberExpression[15,32]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,32] name="result"
      right: ArrayExpression[33,48]
        elements[0]: ChainExpression[34,40]
          expression: CallExpression[34,40] optional
            callee: Identifier[34,35] name="f"
            arguments: Literal[38,39] value=2 raw="2"
        elements[1]: ChainExpression[41,47]
          expression: CallExpression[41,47] optional
            callee: Identifier[41,42] name="f"
            arguments: Literal[45,46] value=2 raw="2"
  body[2]: ExpressionStatement[50,194]
    expression: CallExpression[50,193]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments: CallExpression[62,192]
        callee: MemberExpression[62,76]
          object: Identifier[62,66] name="JSON"
          property: Identifier[67,76] name="stringify"
        arguments[0]: MemberExpression[77,94]
          object: Identifier[77,87] name="globalThis"
          property: Identifier[88,94] name="result"
        arguments[1]: ArrowFunctionExpression[96,191] expression
          params[0]: Identifier[97,100] name="key"
          params[1]: Identifier[102,107] name="value"
          body: ConditionalExpression[112,191]
            test: BinaryExpression[112,137] operator="==="
              left: UnaryExpression[112,124] prefix operator="typeof"
                argument: Identifier[119,124] name="value"
              right: Literal[129,137] value="number" raw="\"number\""
            consequent: ConditionalExpression[140,183]
              test: CallExpression[140,160]
                callee: MemberExpression[140,149]
                  object: Identifier[140,146] name="Object"
                  property: Identifier[147,149] name="is"
                arguments[0]: Identifier[150,155] name="value"
                arguments[1]: UnaryExpression[157,159] prefix operator="-"
                  argument: Literal[158,159] value=0 raw="0"
              consequent: Literal[163,167] value="-0" raw="\"-0\""
              alternate: CallExpression[170,183]
                callee: Identifier[170,176] name="String"
                arguments: Identifier[177,182] name="value"
            alternate: Identifier[186,191] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x + 1;
globalThis.result = [f?.(2), f?.(2)];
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
const f=x=>x+1;globalThis.result=[f?.(2),f?.(2)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let f=x=>x+1;globalThis.result=[f?.(2),f?.(2)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x+1;globalThis.result=[f?.(2),f?.(2)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
