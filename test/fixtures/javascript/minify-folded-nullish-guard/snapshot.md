## tokenizes: tokens

```
name[0,10] .[10,11] name[11,16] =[17,18] ([19,20] name[20,25] ,[25,26] name[27,31] ,[31,32] name[33,38] )[38,39] =>[40,42] {[43,44] if[46,48] ([49,50] name[50,55] )[55,56] return[57,63] num[64,65] ;[65,66] if[68,70] ([71,72] true[72,76] ?[77,78] name[79,83] ??[84,86] name[87,92] :[93,94] num[95,96] )[96,97] return[98,104] num[105,106] ;[106,107] }[108,109] ;[109,110] name[112,119] .[119,120] name[120,123] ([123,124] name[126,136] .[136,137] name[137,142] ([142,143] true[143,147] ,[147,148] num[149,150] ,[150,151] num[152,153] )[153,154] ,[154,155] name[157,167] .[167,168] name[168,173] ([173,174] false[174,179] ,[179,180] null[181,185] ,[185,186] num[187,188] )[188,189] ,[189,190] name[192,202] .[202,203] name[203,208] ([208,209] false[209,214] ,[214,215] num[216,217] ,[217,218] num[219,220] )[220,221] ,[221,222] name[224,234] .[234,235] name[235,240] ([240,241] false[241,246] ,[246,247] null[248,252] ,[252,253] num[254,255] )[255,256] )[257,258] ;[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: ExpressionStatement[0,110]
    expression: AssignmentExpression[0,109] operator="="
      left: MemberExpression[0,16]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,16] name="check"
      right: ArrowFunctionExpression[19,109]
        params[0]: Identifier[20,25] name="first"
        params[1]: Identifier[27,31] name="left"
        params[2]: Identifier[33,38] name="right"
        body: BlockStatement[43,109]
          body[0]: IfStatement[46,66]
            test: Identifier[50,55] name="first"
            consequent: ReturnStatement[57,66]
              argument: Literal[64,65] value=1 raw="1"
          body[1]: IfStatement[68,107]
            test: ConditionalExpression[72,96]
              test: Literal[72,76] value=true raw="true"
              consequent: LogicalExpression[79,92] operator="??"
                left: Identifier[79,83] name="left"
                right: Identifier[87,92] name="right"
              alternate: Literal[95,96] value=0 raw="0"
            consequent: ReturnStatement[98,107]
              argument: Literal[105,106] value=1 raw="1"
  body[1]: ExpressionStatement[112,259]
    expression: CallExpression[112,258]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments[0]: CallExpression[126,154]
        callee: MemberExpression[126,142]
          object: Identifier[126,136] name="globalThis"
          property: Identifier[137,142] name="check"
        arguments[0]: Literal[143,147] value=true raw="true"
        arguments[1]: Literal[149,150] value=0 raw="0"
        arguments[2]: Literal[152,153] value=7 raw="7"
      arguments[1]: CallExpression[157,189]
        callee: MemberExpression[157,173]
          object: Identifier[157,167] name="globalThis"
          property: Identifier[168,173] name="check"
        arguments[0]: Literal[174,179] value=false raw="false"
        arguments[1]: Literal[181,185] raw="null"
        arguments[2]: Literal[187,188] value=7 raw="7"
      arguments[2]: CallExpression[192,221]
        callee: MemberExpression[192,208]
          object: Identifier[192,202] name="globalThis"
          property: Identifier[203,208] name="check"
        arguments[0]: Literal[209,214] value=false raw="false"
        arguments[1]: Literal[216,217] value=0 raw="0"
        arguments[2]: Literal[219,220] value=7 raw="7"
      arguments[3]: CallExpression[224,256]
        callee: MemberExpression[224,240]
          object: Identifier[224,234] name="globalThis"
          property: Identifier[235,240] name="check"
        arguments[0]: Literal[241,246] value=false raw="false"
        arguments[1]: Literal[248,252] raw="null"
        arguments[2]: Literal[254,255] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
globalThis.check =
  (first, left, right) => {
    if (first) return 1;
    if (true ? left ?? right : 0) return 1;
  };
console.log(
  globalThis.check(true, 0, 7),
  globalThis.check(false, null, 7),
  globalThis.check(false, 0, 7),
  globalThis.check(false, null, 0)
);
```

## prints {"mode":"minify"}: code

```
globalThis.check=(first,left,right)=>{if(first)return 1;if(true?left??right:0)return 1};console.log(globalThis.check(true,0,7),globalThis.check(false,null,7),globalThis.check(false,0,7),globalThis.check(false,null,0));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
globalThis.check=(l,e,h)=>{if(l||(e??h))return 1},console.log(globalThis.check(!0,0,7),globalThis.check(!1,null,7),globalThis.check(!1,0,7),globalThis.check(!1,null,0));
```

## prints {"mode":"copy"}: code

```
globalThis.check = (first, left, right) => {
	if (first) return 1;
	if (true ? left ?? right : 0) return 1;
};

console.log(
	globalThis.check(true, 0, 7),
	globalThis.check(false, null, 7),
	globalThis.check(false, 0, 7),
	globalThis.check(false, null, 0)
);

```
