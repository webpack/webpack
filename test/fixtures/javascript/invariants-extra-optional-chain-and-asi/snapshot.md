## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] {[15,16] name[17,18] :[18,19] {[20,21] name[22,23] :[23,24] [[25,26] num[26,27] ,[27,28] {[29,30] name[31,32] :[32,33] num[34,35] }[36,37] ][37,38] }[39,40] }[41,42] ;[42,43] const[44,49] name[50,55] =[56,57] name[58,64] ?.[64,66] name[66,67] ?.[67,69] name[69,70] ?.[70,72] [[72,73] num[73,74] ][74,75] ?.[75,77] name[77,78] ??[79,81] num[82,83] ;[83,84] name[86,89] name[90,92] =[93,94] ([95,96] )[96,97] =>[98,100] name[101,106] ([107,108] function[108,116] ([117,118] )[118,119] {[120,121] name[124,126] =[127,128] ([129,130] )[130,131] =>[132,134] name[135,140] +/-[141,142] num[143,144] ;[144,145] }[146,147] )[147,148] ([148,149] )[149,150] ;[150,151] const[153,158] name[159,167] =[168,169] null[170,174] ;[174,175] const[176,181] name[182,185] =[186,187] name[188,196] ?.[196,198] ([198,199] `[199,200] template[200,201] ${[201,203] name[203,208] }[208,209] template[209,209] `[209,210] )[210,211] ;[211,212] export[214,220] {[221,222] name[223,225] ,[225,226] name[227,230] ,[230,231] name[232,237] }[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,42]
      id: Identifier[6,12] name="source"
      init: ObjectExpression[15,42]
        properties: Property[17,40] kind="init"
          key: Identifier[17,18] name="a"
          value: ObjectExpression[20,40]
            properties: Property[22,38] kind="init"
              key: Identifier[22,23] name="b"
              value: ArrayExpression[25,38]
                elements[0]: Literal[26,27] value=0 raw="0"
                elements[1]: ObjectExpression[29,37]
                  properties: Property[31,35] kind="init"
                    key: Identifier[31,32] name="c"
                    value: Literal[34,35] value=4 raw="4"
  body[1]: VariableDeclaration[44,84] kind="const"
    declarations: VariableDeclarator[50,83]
      id: Identifier[50,55] name="value"
      init: LogicalExpression[58,83] operator="??"
        left: ChainExpression[58,78]
          expression: MemberExpression[58,78] optional
            object: MemberExpression[58,75] computed optional
              object: MemberExpression[58,70] optional
                object: MemberExpression[58,67] optional
                  object: Identifier[58,64] name="source"
                  property: Identifier[66,67] name="a"
                property: Identifier[69,70] name="b"
              property: Literal[73,74] value=1 raw="1"
            property: Identifier[77,78] name="c"
        right: Literal[82,83] value=0 raw="0"
  body[2]: VariableDeclaration[86,151] kind="let"
    declarations: VariableDeclarator[90,150]
      id: Identifier[90,92] name="fn"
      init: ArrowFunctionExpression[95,150] expression
        body: CallExpression[101,150]
          callee: CallExpression[101,148]
            callee: Identifier[101,106] name="value"
            arguments: FunctionExpression[108,147]
              body: BlockStatement[120,147]
                body: ExpressionStatement[124,145]
                  expression: AssignmentExpression[124,144] operator="="
                    left: Identifier[124,126] name="fn"
                    right: ArrowFunctionExpression[129,144] expression
                      body: BinaryExpression[135,144] operator="+"
                        left: Identifier[135,140] name="value"
                        right: Literal[143,144] value=1 raw="1"
  body[3]: VariableDeclaration[153,175] kind="const"
    declarations: VariableDeclarator[159,174]
      id: Identifier[159,167] name="maybeTag"
      init: Literal[170,174] raw="null"
  body[4]: VariableDeclaration[176,212] kind="const"
    declarations: VariableDeclarator[182,211]
      id: Identifier[182,185] name="out"
      init: ChainExpression[188,211]
        expression: CallExpression[188,211] optional
          callee: Identifier[188,196] name="maybeTag"
          arguments: TemplateLiteral[199,210]
            quasis[0]: TemplateElement[200,201] value={"raw":"x","cooked":"x"}
            quasis[1]: TemplateElement[209,209] value={"raw":"","cooked":""} tail
            expressions: Identifier[203,208] name="value"
  body[5]: ExportNamedDeclaration[214,240]
    specifiers[0]: ExportSpecifier[223,225]
      local: Identifier[223,225] name="fn"
      exported: Identifier[223,225] name="fn"
    specifiers[1]: ExportSpecifier[227,230]
      local: Identifier[227,230] name="out"
      exported: Identifier[227,230] name="out"
    specifiers[2]: ExportSpecifier[232,237]
      local: Identifier[232,237] name="value"
      exported: Identifier[232,237] name="value"
```

## prints {"mode":"beautify"}: code

```
const source = { a: { b: [0, { c: 4 }] } };
const value = source?.a?.b?.[1]?.c ?? 0;
let fn =
  () => value(
    function() {
      fn = () => value + 1;
    }
  )();
const maybeTag = null;
const out = maybeTag?.(`x${value}`);
export { fn, out, value };
```

## prints {"mode":"minify"}: code

```
const source={a:{b:[0,{c:4}]}};const value=source?.a?.b?.[1]?.c??0;let fn=()=>value(function(){fn=()=>value+1})();const maybeTag=null;const out=maybeTag?.(`x${value}`);export{fn,out,value};
```

## prints {"mode":"copy"}: code

```
const source = { a: { b: [0, { c: 4 }] } };
const value = source?.a?.b?.[1]?.c ?? 0;

let fn = () => value
(function () {
  fn = () => value + 1;
})();

const maybeTag = null;
const out = maybeTag?.(`x${value}`);

export { fn, out, value };

```
