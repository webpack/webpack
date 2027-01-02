## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] return[20,26] {[27,28] name[29,34] ([34,35] name[35,36] ,[36,37] name[38,39] )[39,40] {[41,42] return[43,49] name[50,51] +/-[52,53] name[54,55] ;[55,56] }[57,58] }[59,60] ;[60,61] }[62,63] function[64,72] name[73,79] ([79,80] )[80,81] {[82,83] return[85,91] {[92,93] name[94,99] ([99,100] name[100,101] ,[101,102] name[103,104] )[104,105] {[106,107] return[108,114] name[115,116] +/-[117,118] name[119,120] ;[120,121] }[122,123] }[124,125] ;[125,126] }[127,128] name[129,136] .[136,137] name[137,140] ([140,141] name[141,146] ([146,147] )[147,148] .[148,149] name[149,154] ([154,155] num[155,156] ,[156,157] num[158,159] )[159,160] ,[160,161] name[162,168] ([168,169] )[169,170] .[170,171] name[171,176] ([176,177] num[177,178] ,[178,179] num[180,181] )[181,182] )[182,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] ([197,198] {[198,199] name[200,205] ([205,206] )[206,207] {[208,209] return[210,216] num[217,218] ;[218,219] }[220,221] }[222,223] )[223,224] .[224,225] name[225,230] ([230,231] )[231,232] )[232,233] ;[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,63]
      body: ReturnStatement[20,61]
        argument: ObjectExpression[27,60]
          properties: Property[29,58] method kind="init"
            key: Identifier[29,34] name="value"
            value: FunctionExpression[34,58]
              params[0]: Identifier[35,36] name="a"
              params[1]: Identifier[38,39] name="b"
              body: BlockStatement[41,58]
                body: ReturnStatement[43,56]
                  argument: BinaryExpression[50,55] operator="+"
                    left: Identifier[50,51] name="a"
                    right: Identifier[54,55] name="b"
  body[1]: FunctionDeclaration[64,128]
    id: Identifier[73,79] name="second"
    body: BlockStatement[82,128]
      body: ReturnStatement[85,126]
        argument: ObjectExpression[92,125]
          properties: Property[94,123] method kind="init"
            key: Identifier[94,99] name="value"
            value: FunctionExpression[99,123]
              params[0]: Identifier[100,101] name="a"
              params[1]: Identifier[103,104] name="b"
              body: BlockStatement[106,123]
                body: ReturnStatement[108,121]
                  argument: BinaryExpression[115,120] operator="-"
                    left: Identifier[115,116] name="a"
                    right: Identifier[119,120] name="b"
  body[2]: ExpressionStatement[129,184]
    expression: CallExpression[129,183]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments[0]: CallExpression[141,160]
        callee: MemberExpression[141,154]
          object: CallExpression[141,148]
            callee: Identifier[141,146] name="first"
          property: Identifier[149,154] name="value"
        arguments[0]: Literal[155,156] value=1 raw="1"
        arguments[1]: Literal[158,159] value=2 raw="2"
      arguments[1]: CallExpression[162,182]
        callee: MemberExpression[162,176]
          object: CallExpression[162,170]
            callee: Identifier[162,168] name="second"
          property: Identifier[171,176] name="value"
        arguments[0]: Literal[177,178] value=5 raw="5"
        arguments[1]: Literal[180,181] value=3 raw="3"
  body[3]: ExpressionStatement[185,234]
    expression: CallExpression[185,233]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments: CallExpression[197,232]
        callee: MemberExpression[197,230]
          object: ObjectExpression[198,223]
            properties: Property[200,221] method kind="init"
              key: Identifier[200,205] name="value"
              value: FunctionExpression[205,221]
                body: BlockStatement[208,221]
                  body: ReturnStatement[210,219]
                    argument: Literal[217,218] value=3 raw="3"
          property: Identifier[225,230] name="value"
```

## prints {"mode":"beautify"}: code

```
function first() {
  return {
    value(a, b) {
      return a + b;
    },
  };
}
function second() {
  return {
    value(a, b) {
      return a - b;
    },
  };
}
console.log(first().value(1, 2), second().value(5, 3));
console.log(
  {
    value() {
      return 3;
    },
  }.value()
);
```

## prints {"mode":"minify"}: code

```
function first(){return{value(a,b){return a+b}}}function second(){return{value(a,b){return a-b}}}console.log(first().value(1,2),second().value(5,3));console.log({value(){return 3}}.value());
```

## prints {"mode":"copy"}: code

```
function first() {
	return { value(a, b) { return a + b; } };
}
function second() {
	return { value(a, b) { return a - b; } };
}
console.log(first().value(1, 2), second().value(5, 3));
console.log(({ value() { return 3; } }).value());

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function first(){return{value(a,b){return a+b}}}function second(){return{value(a,b){return a-b}}}console.log(first().value(1,2),second().value(5,3)),console.log(3);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function first(){return{value(e,n){return e+n}}}function second(){return{value(e,n){return e-n}}}console.log(first().value(1,2),second().value(5,3)),console.log(3);
```
