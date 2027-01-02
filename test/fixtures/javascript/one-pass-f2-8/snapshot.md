## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] name[14,15] :[15,16] num[17,18] ,[18,19] ...[20,23] ([23,24] void[24,28] num[29,30] )[30,31] }[32,33] ,[33,34] {[35,36] ...[37,40] ([40,41] null[41,45] )[45,46] ,[46,47] name[48,49] :[49,50] num[51,52] }[53,54] ,[54,55] {[56,57] ...[58,61] ([61,62] num[62,63] )[63,64] }[65,66] ,[66,67] {[68,69] ...[70,73] ([73,74] void[74,78] name[79,80] ([80,81] )[81,82] )[82,83] }[84,85] ,[85,86] {[87,88] ...[89,92] ([92,93] string[93,97|94,96]="ab" )[97,98] }[99,100] ,[100,101] {[102,103] name[104,105] :[105,106] num[107,108] ,[108,109] ...[110,113] name[113,122] }[123,124] )[124,125] ;[125,126] function[127,135] name[136,137] ([137,138] name[138,147] )[147,148] {[149,150] return[151,157] {[158,159] ...[160,163] name[163,172] }[173,174] ;[174,175] }[176,177] name[178,181] .[181,182] name[182,183] =[184,185] name[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: ExpressionStatement[0,126]
    expression: CallExpression[0,125]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: ObjectExpression[12,33]
        properties[0]: Property[14,18] kind="init"
          key: Identifier[14,15] name="a"
          value: Literal[17,18] value=1 raw="1"
        properties[1]: SpreadElement[20,31]
          argument: UnaryExpression[24,30] prefix operator="void"
            argument: Literal[29,30] value=0 raw="0"
      arguments[1]: ObjectExpression[35,54]
        properties[0]: SpreadElement[37,46]
          argument: Literal[41,45] raw="null"
        properties[1]: Property[48,52] kind="init"
          key: Identifier[48,49] name="b"
          value: Literal[51,52] value=2 raw="2"
      arguments[2]: ObjectExpression[56,66]
        properties: SpreadElement[58,64]
          argument: Literal[62,63] value=1 raw="1"
      arguments[3]: ObjectExpression[68,85]
        properties: SpreadElement[70,83]
          argument: UnaryExpression[74,82] prefix operator="void"
            argument: CallExpression[79,82]
              callee: Identifier[79,80] name="f"
      arguments[4]: ObjectExpression[87,100]
        properties: SpreadElement[89,98]
          argument: Literal[93,97] value="ab" raw="\"ab\""
      arguments[5]: ObjectExpression[102,124]
        properties[0]: Property[104,108] kind="init"
          key: Identifier[104,105] name="c"
          value: Literal[107,108] value=3 raw="3"
        properties[1]: SpreadElement[110,122]
          argument: Identifier[113,122] name="undefined"
  body[1]: FunctionDeclaration[127,177]
    id: Identifier[136,137] name="g"
    params: Identifier[138,147] name="undefined"
    body: BlockStatement[149,177]
      body: ReturnStatement[151,175]
        argument: ObjectExpression[158,174]
          properties: SpreadElement[160,172]
            argument: Identifier[163,172] name="undefined"
  body[2]: ExpressionStatement[178,188]
    expression: AssignmentExpression[178,187] operator="="
      left: MemberExpression[178,183]
        object: Identifier[178,181] name="out"
        property: Identifier[182,183] name="g"
      right: Identifier[186,187] name="g"
```

## prints {"mode":"beautify"}: code

```
console.log(
  { a: 1, ...void 0 },
  { ...null, b: 2 },
  { ...1 },
  { ...void f() },
  { ..."ab" },
  { c: 3, ...undefined }
);
function g(undefined) {
  return { ...undefined };
}
out.g = g;
```

## prints {"mode":"minify"}: code

```
console.log({a:1,...void 0},{...null,b:2},{...1},{...void f()},{..."ab"},{c:3,...undefined});function g(undefined){return{...undefined}}out.g=g;
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
console.log({a:1},{b:2},{},{...void f()},{...`ab`},{c:3}),out.g=function(undefined){return{...undefined}};
```

## prints {"mode":"copy"}: code

```
console.log({ a: 1, ...(void 0) }, { ...(null), b: 2 }, { ...(1) }, { ...(void f()) }, { ...("ab") }, { c: 3, ...undefined });
function g(undefined) { return { ...undefined }; }
out.g = g;

```
