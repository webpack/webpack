## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] =>[7,9] ([10,11] {[11,12] }[12,13] )[13,14] ;[14,15] name[16,17] =[18,19] ([20,21] )[21,22] =>[23,25] ([26,27] {[27,28] }[28,29] )[29,30] .[30,31] name[31,32] ;[32,33] name[34,35] =[36,37] name[38,43] name[44,45] =>[46,48] name[49,50] ;[50,51] name[52,53] =[54,55] ([56,57] ...[57,60] name[60,61] )[61,62] =>[63,65] name[66,67] ;[67,68] name[69,70] =[71,72] ([73,74] [[74,75] name[75,76] ][76,77] )[77,78] =>[79,81] name[82,83] ;[83,84] name[85,86] =[87,88] ([89,90] )[90,91] =>[92,94] {[95,96] return[97,103] }[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="c"
      right: ArrowFunctionExpression[4,14] expression
        body: ObjectExpression[11,13]
  body[1]: ExpressionStatement[16,33]
    expression: AssignmentExpression[16,32] operator="="
      left: Identifier[16,17] name="d"
      right: ArrowFunctionExpression[20,32] expression
        body: MemberExpression[26,32]
          object: ObjectExpression[27,29]
          property: Identifier[31,32] name="x"
  body[2]: ExpressionStatement[34,51]
    expression: AssignmentExpression[34,50] operator="="
      left: Identifier[34,35] name="e"
      right: ArrowFunctionExpression[38,50] expression async
        params: Identifier[44,45] name="x"
        body: Identifier[49,50] name="x"
  body[3]: ExpressionStatement[52,68]
    expression: AssignmentExpression[52,67] operator="="
      left: Identifier[52,53] name="g"
      right: ArrowFunctionExpression[56,67] expression
        params: RestElement[57,61]
          argument: Identifier[60,61] name="a"
        body: Identifier[66,67] name="a"
  body[4]: ExpressionStatement[69,84]
    expression: AssignmentExpression[69,83] operator="="
      left: Identifier[69,70] name="h"
      right: ArrowFunctionExpression[73,83] expression
        params: ArrayPattern[74,77]
          elements: Identifier[75,76] name="a"
        body: Identifier[82,83] name="a"
  body[5]: ExpressionStatement[85,105]
    expression: AssignmentExpression[85,105] operator="="
      left: Identifier[85,86] name="i"
      right: ArrowFunctionExpression[89,105]
        body: BlockStatement[95,105]
          body: ReturnStatement[97,103]
```

## prints {"mode":"beautify"}: code

```
c = () => ({});
d = () => ({}.x);
e = async (x) => x;
g = (...a) => a;
h = ([a]) => a;
i = () => {};
```

## prints {"mode":"minify"}: code

```
c=()=>({});d=()=>({}.x);e=async x=>x;g=(...a)=>a;h=([a])=>a;i=()=>{};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
c=()=>({}),d=()=>({}.x),e=async a=>a,g=(...a)=>a,h=([a])=>a,i=()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
c=()=>({}),d=()=>({}.x),e=async a=>a,g=(...a)=>a,h=([a])=>a,i=()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
c=()=>({}),d=()=>({}.x),e=async x=>x,g=(...a)=>a,h=([a])=>a,i=()=>{};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
c=()=>({}),d=()=>({}.x),e=async a=>a,g=(...a)=>a,h=([a])=>a,i=()=>{}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
c=()=>({}),d=()=>({}.x),e=async c=>c,g=(...c)=>c,h=([c])=>c,i=()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
c=()=>({}),d=()=>({}.x),e=async c=>c,g=(...c)=>c,h=([c])=>c,i=()=>{};
```

## prints {"mode":"copy"}: code

```
c = () => ({}); d = () => ({}).x; e = async x => x; g = (...a) => a; h = ([a]) => a; i = () => { return }
```
