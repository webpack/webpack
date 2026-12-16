## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] ([6,7] {[7,8] }[8,9] )[9,10] .[10,11] name[11,12] ;[12,13] ([14,15] )[15,16] =>[17,19] ([20,21] {[21,22] }[22,23] ,[23,24] num[25,26] )[26,27] ;[27,28] ([29,30] )[30,31] =>[32,34] ([35,36] {[36,37] }[37,38] )[38,39] ([39,40] )[40,41] ;[41,42] ([43,44] )[44,45] =>[46,48] ([49,50] {[50,51] }[51,52] )[52,53] `[53,54] template[54,55] `[55,56] ;[56,57] ([58,59] )[59,60] =>[61,63] ([64,65] {[65,66] }[66,67] )[67,68] ?.[68,70] name[70,71] ;[71,72] ([73,74] )[74,75] =>[76,78] ([79,80] {[80,81] }[81,82] )[82,83] ?[84,85] num[86,87] :[88,89] num[90,91] ;[91,92] ([93,94] )[94,95] =>[96,98] ([99,100] {[100,101] }[101,102] )[102,103] .[103,104] name[104,105] ++/--[105,107] ;[107,108] ([109,110] )[110,111] =>[112,114] ([115,116] {[116,117] }[117,118] )[118,119] +/-[120,121] num[122,123] ;[123,124] ([125,126] )[126,127] =>[128,130] ([131,132] {[132,133] }[133,134] )[134,135] ;[135,136] ([137,138] )[138,139] =>[140,142] {[143,144] }[144,145] ;[145,146] ([147,148] )[148,149] =>[150,152] {[153,154] name[155,156] }[157,158] ;[158,159] ([160,161] )[161,162] =>[163,165] {[166,167] return[168,174] name[175,176] }[177,178] ;[178,179] ([180,181] )[181,182] =>[183,185] {[186,187] return[188,194] }[195,196] ;[196,197] ([198,199] name[199,200] )[200,201] =>[202,204] {[205,206] name[207,208] ;[208,209] return[210,216] name[217,218] }[219,220] ;[220,221] end=221
```

## parses: tree

```
Program[0,221] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,12] expression
      body: MemberExpression[6,12]
        object: ObjectExpression[7,9]
        property: Identifier[11,12] name="a"
  body[1]: ExpressionStatement[14,28]
    expression: ArrowFunctionExpression[14,27] expression
      body: SequenceExpression[21,26]
        expressions[0]: ObjectExpression[21,23]
        expressions[1]: Literal[25,26] value=1 raw="1"
  body[2]: ExpressionStatement[29,42]
    expression: ArrowFunctionExpression[29,41] expression
      body: CallExpression[35,41]
        callee: ObjectExpression[36,38]
  body[3]: ExpressionStatement[43,57]
    expression: ArrowFunctionExpression[43,56] expression
      body: TaggedTemplateExpression[49,56]
        tag: ObjectExpression[50,52]
        quasi: TemplateLiteral[53,56]
          quasis: TemplateElement[54,55] value={"raw":"x","cooked":"x"} tail
  body[4]: ExpressionStatement[58,72]
    expression: ArrowFunctionExpression[58,71] expression
      body: ChainExpression[64,71]
        expression: MemberExpression[64,71] optional
          object: ObjectExpression[65,67]
          property: Identifier[70,71] name="a"
  body[5]: ExpressionStatement[73,92]
    expression: ArrowFunctionExpression[73,91] expression
      body: ConditionalExpression[79,91]
        test: ObjectExpression[80,82]
        consequent: Literal[86,87] value=1 raw="1"
        alternate: Literal[90,91] value=2 raw="2"
  body[6]: ExpressionStatement[93,108]
    expression: ArrowFunctionExpression[93,107] expression
      body: UpdateExpression[99,107] operator="++"
        argument: MemberExpression[99,105]
          object: ObjectExpression[100,102]
          property: Identifier[104,105] name="a"
  body[7]: ExpressionStatement[109,124]
    expression: ArrowFunctionExpression[109,123] expression
      body: BinaryExpression[115,123] operator="+"
        left: ObjectExpression[116,118]
        right: Literal[122,123] value=1 raw="1"
  body[8]: ExpressionStatement[125,136]
    expression: ArrowFunctionExpression[125,135] expression
      body: ObjectExpression[132,134]
  body[9]: ExpressionStatement[137,146]
    expression: ArrowFunctionExpression[137,145]
      body: BlockStatement[143,145]
  body[10]: ExpressionStatement[147,159]
    expression: ArrowFunctionExpression[147,158]
      body: BlockStatement[153,158]
        body: ExpressionStatement[155,156]
          expression: Identifier[155,156] name="a"
  body[11]: ExpressionStatement[160,179]
    expression: ArrowFunctionExpression[160,178]
      body: BlockStatement[166,178]
        body: ReturnStatement[168,176]
          argument: Identifier[175,176] name="a"
  body[12]: ExpressionStatement[180,197]
    expression: ArrowFunctionExpression[180,196]
      body: BlockStatement[186,196]
        body: ReturnStatement[188,194]
  body[13]: ExpressionStatement[198,221]
    expression: ArrowFunctionExpression[198,220]
      params: Identifier[199,200] name="a"
      body: BlockStatement[205,220]
        body[0]: ExpressionStatement[207,209]
          expression: Identifier[207,208] name="b"
        body[1]: ReturnStatement[210,218]
          argument: Identifier[217,218] name="a"
```

## prints {"mode":"beautify"}: code

```
() => ({}.a);
() => ({}, 1);
() => ({}());
() => ({}`x`);
() => ({}?.a);
() => ({} ? 1 : 2);
() => ({}.a++);
() => ({} + 1);
() => ({});
() => {};
() => {
  a;
};
() => a;
() => {};
(a) => {
  b;
  return a;
};
```

## prints {"mode":"minify"}: code

```
()=>({}.a);()=>({},1);()=>({}());()=>({}`x`);()=>({}?.a);()=>({}?1:2);()=>({}.a++);()=>({}+1);()=>({});()=>{};()=>{a};()=>a;()=>{};a=>{b;return a};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */

```

## prints {"mode":"copy"}: code

```
() => ({}).a; () => ({}, 1); () => ({})(); () => ({})`x`; () => ({})?.a; () => ({}) ? 1 : 2; () => ({}).a++; () => ({}) + 1; () => ({}); () => {}; () => { a }; () => { return a }; () => { return }; (a) => { b; return a };
```
