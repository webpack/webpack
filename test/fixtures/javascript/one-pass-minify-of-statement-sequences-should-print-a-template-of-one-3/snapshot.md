## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] function[13,21] name[22,23] ([23,24] name[24,25] )[25,26] {[27,28] return[30,36] [[37,38] `[38,39] template[39,39] ${[39,41] num[41,42] }[42,43] template[43,43] `[43,44] ,[44,45] `[46,47] template[47,47] ${[47,49] string[49,52|50,51]="b" }[52,53] template[53,53] `[53,54] ,[54,55] `[56,57] template[57,57] ${[57,59] name[59,60] }[60,61] template[61,61] `[61,62] ,[62,63] `[64,65] template[65,65] ${[65,67] name[67,68] }[68,69] template[69,69] `[69,70] ][70,71] ;[71,72] }[73,74] name[75,82] .[82,83] name[83,86] ([86,87] name[87,88] ([88,89] num[89,90] )[90,91] .[91,92] name[92,96] ([96,97] )[97,98] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: FunctionDeclaration[13,74]
    id: Identifier[22,23] name="f"
    params: Identifier[24,25] name="x"
    body: BlockStatement[27,74]
      body: ReturnStatement[30,72]
        argument: ArrayExpression[37,71]
          elements[0]: TemplateLiteral[38,44]
            quasis[0]: TemplateElement[39,39] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[43,43] value={"raw":"","cooked":""} tail
            expressions: Literal[41,42] value=1 raw="1"
          elements[1]: TemplateLiteral[46,54]
            quasis[0]: TemplateElement[47,47] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[53,53] value={"raw":"","cooked":""} tail
            expressions: Literal[49,52] value="b" raw="\"b\""
          elements[2]: TemplateLiteral[56,62]
            quasis[0]: TemplateElement[57,57] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[61,61] value={"raw":"","cooked":""} tail
            expressions: Identifier[59,60] name="a"
          elements[3]: TemplateLiteral[64,70]
            quasis[0]: TemplateElement[65,65] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[69,69] value={"raw":"","cooked":""} tail
            expressions: Identifier[67,68] name="x"
  body[2]: ExpressionStatement[75,100]
    expression: CallExpression[75,99]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[87,98]
        callee: MemberExpression[87,96]
          object: CallExpression[87,91]
            callee: Identifier[87,88] name="f"
            arguments: Literal[89,90] value=2 raw="2"
          property: Identifier[92,96] name="join"
```

## prints {"mode":"beautify"}: code

```
const a = 1;
function f(x) {
  return [`${1}`, `${"b"}`, `${a}`, `${x}`];
}
console.log(f(2).join());
```

## prints {"mode":"minify"}: code

```
const a=1;function f(x){return[`${1}`,`${"b"}`,`${a}`,`${x}`]}console.log(f(2).join());
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
const a=1;function f(x){return["1","b","1",""+x]}console.log(f(2).join());
```

## prints {"mode":"copy"}: code

```
const a = 1;
function f(x) {
	return [`${1}`, `${"b"}`, `${a}`, `${x}`];
}
console.log(f(2).join());

```
