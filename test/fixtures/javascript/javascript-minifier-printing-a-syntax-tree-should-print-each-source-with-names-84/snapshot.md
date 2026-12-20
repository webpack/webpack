## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] for[14,17] name[18,23] ([24,25] const[25,30] name[31,32] name[33,35] name[36,37] )[37,38] ;[38,39] }[40,41] ;[41,42] name[43,48] name[49,50] =>[51,53] name[54,55] ;[55,56] name[57,62] ([63,64] name[64,65] ,[65,66] name[67,68] )[68,69] =>[70,72] name[73,74] ;[74,75] ([76,77] name[77,82] )[82,83] =>[84,86] num[87,88] ;[88,89] name[90,95] ;[95,96] name[97,102] ([102,103] )[103,104] ;[104,105] name[106,111] ([111,112] name[112,113] )[113,114] ;[114,115] name[116,117] =[118,119] name[120,125] function[126,134] ([135,136] )[136,137] {[138,139] }[139,140] ;[140,141] name[142,143] =[144,145] name[146,151] function[152,160] *[160,161] ([162,163] )[163,164] {[165,166] }[166,167] ;[167,168] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: ArrowFunctionExpression[0,41] async
      body: BlockStatement[12,41]
        body: ForOfStatement[14,39] await
          left: VariableDeclaration[25,32] kind="const"
            declarations: VariableDeclarator[31,32]
              id: Identifier[31,32] name="a"
          right: Identifier[36,37] name="b"
          body: EmptyStatement[38,39]
  body[1]: ExpressionStatement[43,56]
    expression: ArrowFunctionExpression[43,55] expression async
      params: Identifier[49,50] name="x"
      body: Identifier[54,55] name="x"
  body[2]: ExpressionStatement[57,75]
    expression: ArrowFunctionExpression[57,74] expression async
      params[0]: Identifier[64,65] name="a"
      params[1]: Identifier[67,68] name="b"
      body: Identifier[73,74] name="a"
  body[3]: ExpressionStatement[76,89]
    expression: ArrowFunctionExpression[76,88] expression
      params: Identifier[77,82] name="async"
      body: Literal[87,88] value=1 raw="1"
  body[4]: ExpressionStatement[90,96]
    expression: Identifier[90,95] name="async"
  body[5]: ExpressionStatement[97,105]
    expression: CallExpression[97,104]
      callee: Identifier[97,102] name="async"
  body[6]: ExpressionStatement[106,115]
    expression: CallExpression[106,114]
      callee: Identifier[106,111] name="async"
      arguments: Identifier[112,113] name="a"
  body[7]: ExpressionStatement[116,141]
    expression: AssignmentExpression[116,140] operator="="
      left: Identifier[116,117] name="x"
      right: FunctionExpression[120,140] async
        body: BlockStatement[138,140]
  body[8]: ExpressionStatement[142,168]
    expression: AssignmentExpression[142,167] operator="="
      left: Identifier[142,143] name="x"
      right: FunctionExpression[146,167] generator async
        body: BlockStatement[165,167]
```

## prints {"mode":"beautify"}: code

```
async () => {
  for await (const a of b) ;
};
async (x) => x;
async (a, b) => a;
(async) => 1;
async;
async();
async(a);
x = async function () {};
x = async function* () {};
```

## prints {"mode":"minify"}: code

```
async()=>{for await(const a of b);};async x=>x;async(a,b)=>a;async=>1;async;async();async(a);x=async function(){};x=async function*(){};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
async,async(),async(a),x=async function(){},x=async function*(){};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
async,async(),async(a),x=async function(){},x=async function*(){};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
async,async(),async(a),x=async function(){},x=async function*(){};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
async,async(),async(a),x=async function(){},x=async function*(){}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
async,async(),async(a),x=async function(){},x=async function*(){};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
async,async(),async(a),x=async function(){},x=async function*(){};
```

## prints {"mode":"copy"}: code

```
async () => { for await (const a of b); }; async x => x; async (a, b) => a; (async) => 1; async; async(); async(a); x = async function () {}; x = async function* () {};
```
