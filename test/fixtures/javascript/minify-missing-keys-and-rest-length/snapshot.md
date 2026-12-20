## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] name[14,15] :[15,16] num[17,18] }[19,20] .[20,21] name[21,22] ,[22,23] {[24,25] name[26,27] :[27,28] num[29,30] }[31,32] [[32,33] string[33,36|34,35]="c" ][36,37] ,[37,38] {[39,40] num[41,42] :[42,43] num[44,45] }[46,47] [[47,48] num[48,49] ][49,50] ,[50,51] [[52,53] string[53,58|54,57]="foo" ][58,59] [[59,60] num[60,61] ][61,62] )[62,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] {[77,78] name[79,80] :[80,81] num[82,83] }[84,85] .[85,86] name[86,94] ==/!=/===/!==[95,98] name[99,105] .[105,106] name[106,115] .[115,116] name[116,124] )[124,125] ;[125,126] ([127,128] function[128,136] ([137,138] ...[138,141] name[141,147] )[147,148] {[149,150] name[152,159] .[159,160] name[160,163] ([163,164] name[164,170] .[170,171] name[171,177] )[177,178] ;[178,179] }[180,181] )[181,182] ([182,183] num[183,184] ,[184,185] num[186,187] ,[187,188] num[189,190] )[190,191] ;[191,192] ([193,194] function[194,202] ([203,204] name[204,209] ,[209,210] ...[211,214] name[214,218] )[218,219] {[220,221] name[223,230] .[230,231] name[231,234] ([234,235] name[235,239] .[239,240] name[240,246] )[246,247] ;[247,248] }[249,250] )[250,251] ([251,252] )[252,253] ;[253,254] ([255,256] function[256,264] ([265,266] name[266,271] )[271,272] {[273,274] name[276,283] .[283,284] name[284,287] ([287,288] name[288,293] &&[294,296] name[297,302] ,[302,303] name[304,309] ||[310,312] name[313,318] )[318,319] ;[319,320] }[321,322] )[322,323] ([323,324] num[324,325] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
  body[0]: ExpressionStatement[0,64]
    expression: CallExpression[0,63]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: MemberExpression[12,22]
        object: ObjectExpression[12,20]
          properties: Property[14,18] kind="init"
            key: Identifier[14,15] name="b"
            value: Literal[17,18] value=2 raw="2"
        property: Identifier[21,22] name="a"
      arguments[1]: MemberExpression[24,37] computed
        object: ObjectExpression[24,32]
          properties: Property[26,30] kind="init"
            key: Identifier[26,27] name="b"
            value: Literal[29,30] value=2 raw="2"
        property: Literal[33,36] value="c" raw="\"c\""
      arguments[2]: MemberExpression[39,50] computed
        object: ObjectExpression[39,47]
          properties: Property[41,45] kind="init"
            key: Literal[41,42] value=0 raw="0"
            value: Literal[44,45] value=1 raw="1"
        property: Literal[48,49] value=1 raw="1"
      arguments[3]: MemberExpression[52,62] computed
        object: ArrayExpression[52,59]
          elements: Literal[53,58] value="foo" raw="\"foo\""
        property: Literal[60,61] value=1 raw="1"
  body[1]: ExpressionStatement[65,126]
    expression: CallExpression[65,125]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: BinaryExpression[77,124] operator="==="
        left: MemberExpression[77,94]
          object: ObjectExpression[77,85]
            properties: Property[79,83] kind="init"
              key: Identifier[79,80] name="b"
              value: Literal[82,83] value=2 raw="2"
          property: Identifier[86,94] name="toString"
        right: MemberExpression[99,124]
          object: MemberExpression[99,115]
            object: Identifier[99,105] name="Object"
            property: Identifier[106,115] name="prototype"
          property: Identifier[116,124] name="toString"
  body[2]: ExpressionStatement[127,192]
    expression: CallExpression[127,191]
      callee: FunctionExpression[128,181]
        params: RestElement[138,147]
          argument: Identifier[141,147] name="values"
        body: BlockStatement[149,181]
          body: ExpressionStatement[152,179]
            expression: CallExpression[152,178]
              callee: MemberExpression[152,163]
                object: Identifier[152,159] name="console"
                property: Identifier[160,163] name="log"
              arguments: MemberExpression[164,177]
                object: Identifier[164,170] name="values"
                property: Identifier[171,177] name="length"
      arguments[0]: Literal[183,184] value=1 raw="1"
      arguments[1]: Literal[186,187] value=2 raw="2"
      arguments[2]: Literal[189,190] value=3 raw="3"
  body[3]: ExpressionStatement[193,254]
    expression: CallExpression[193,253]
      callee: FunctionExpression[194,250]
        params[0]: Identifier[204,209] name="first"
        params[1]: RestElement[211,218]
          argument: Identifier[214,218] name="rest"
        body: BlockStatement[220,250]
          body: ExpressionStatement[223,248]
            expression: CallExpression[223,247]
              callee: MemberExpression[223,234]
                object: Identifier[223,230] name="console"
                property: Identifier[231,234] name="log"
              arguments: MemberExpression[235,246]
                object: Identifier[235,239] name="rest"
                property: Identifier[240,246] name="length"
  body[4]: ExpressionStatement[255,327]
    expression: CallExpression[255,326]
      callee: FunctionExpression[256,322]
        params: Identifier[266,271] name="value"
        body: BlockStatement[273,322]
          body: ExpressionStatement[276,320]
            expression: CallExpression[276,319]
              callee: MemberExpression[276,287]
                object: Identifier[276,283] name="console"
                property: Identifier[284,287] name="log"
              arguments[0]: LogicalExpression[288,302] operator="&&"
                left: Identifier[288,293] name="value"
                right: Identifier[297,302] name="value"
              arguments[1]: LogicalExpression[304,318] operator="||"
                left: Identifier[304,309] name="value"
                right: Identifier[313,318] name="value"
      arguments: Literal[324,325] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log({ b: 2 }.a, { b: 2 }["c"], { 0: 1 }[1], ["foo"][1]);
console.log({ b: 2 }.toString === Object.prototype.toString);
(
  function (...values) {
    console.log(values.length);
  }
)(1, 2, 3);
(
  function (first, ...rest) {
    console.log(rest.length);
  }
)();
(
  function (value) {
    console.log(value && value, value || value);
  }
)(0);
```

## prints {"mode":"minify"}: code

```
console.log({b:2}.a,{b:2}["c"],{0:1}[1],["foo"][1]);console.log({b:2}.toString===Object.prototype.toString);(function(...values){console.log(values.length)})(1,2,3);(function(first,...rest){console.log(rest.length)})();(function(value){console.log(value&&value,value||value)})(0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(void 0,void 0,void 0,void 0),console.log({b:2}.toString===Object.prototype.toString),console.log(3),console.log(0),console.log(0,0);
```

## prints {"mode":"copy"}: code

```
console.log({ b: 2 }.a, { b: 2 }["c"], { 0: 1 }[1], ["foo"][1]);
console.log({ b: 2 }.toString === Object.prototype.toString);
(function (...values) {
	console.log(values.length);
})(1, 2, 3);
(function (first, ...rest) {
	console.log(rest.length);
})();
(function (value) {
	console.log(value && value, value || value);
})(0);

```
