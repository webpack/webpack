## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] ([3,4] )[4,5] =>[5,7] +/-[7,8] name[8,9] )[9,10] ([10,11] )[11,12] **[12,14] num[14,15] ;[15,16] name[16,17] =[17,18] ([18,19] ([19,20] )[20,21] =>[21,23] !/~[23,24] name[24,25] )[25,26] ([26,27] )[27,28] .[28,29] name[29,30] ;[30,31] name[31,32] =[32,33] ([33,34] ([34,35] )[35,36] =>[36,38] !/~[38,39] name[39,40] )[40,41] ([41,42] )[42,43] ([43,44] )[44,45] ;[45,46] name[46,47] =[47,48] `[48,49] template[49,49] ${[49,51] ([51,52] ([52,53] )[53,54] =>[54,56] !/~[56,57] name[57,58] )[58,59] ([59,60] )[60,61] }[61,62] template[62,62] `[62,63] ;[63,64] name[64,65] =[65,66] ([66,67] ([67,68] )[68,69] =>[69,71] void[71,75] name[76,77] )[77,78] ([78,79] )[79,80] `[80,81] template[81,81] `[81,82] ;[82,83] function[83,91] name[92,93] ([93,94] )[94,95] {[95,96] do[96,98] {[98,99] break[99,104] }[104,105] while[105,110] ([110,111] name[111,112] )[112,113] }[113,114] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,15] operator="**"
        left: CallExpression[2,12]
          callee: ArrowFunctionExpression[3,9] expression
            body: UnaryExpression[7,9] prefix operator="-"
              argument: Identifier[8,9] name="a"
        right: Literal[14,15] value=2 raw="2"
  body[1]: ExpressionStatement[16,31]
    expression: AssignmentExpression[16,30] operator="="
      left: Identifier[16,17] name="x"
      right: MemberExpression[18,30]
        object: CallExpression[18,28]
          callee: ArrowFunctionExpression[19,25] expression
            body: UnaryExpression[23,25] prefix operator="!"
              argument: Identifier[24,25] name="a"
        property: Identifier[29,30] name="b"
  body[2]: ExpressionStatement[31,46]
    expression: AssignmentExpression[31,45] operator="="
      left: Identifier[31,32] name="x"
      right: CallExpression[33,45]
        callee: CallExpression[33,43]
          callee: ArrowFunctionExpression[34,40] expression
            body: UnaryExpression[38,40] prefix operator="!"
              argument: Identifier[39,40] name="a"
  body[3]: ExpressionStatement[46,64]
    expression: AssignmentExpression[46,63] operator="="
      left: Identifier[46,47] name="x"
      right: TemplateLiteral[48,63]
        quasis[0]: TemplateElement[49,49] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[62,62] value={"raw":"","cooked":""} tail
        expressions: CallExpression[51,61]
          callee: ArrowFunctionExpression[52,58] expression
            body: UnaryExpression[56,58] prefix operator="!"
              argument: Identifier[57,58] name="a"
  body[4]: ExpressionStatement[64,83]
    expression: AssignmentExpression[64,82] operator="="
      left: Identifier[64,65] name="x"
      right: TaggedTemplateExpression[66,82]
        tag: CallExpression[66,80]
          callee: ArrowFunctionExpression[67,77] expression
            body: UnaryExpression[71,77] prefix operator="void"
              argument: Identifier[76,77] name="a"
        quasi: TemplateLiteral[80,82]
          quasis: TemplateElement[81,81] value={"raw":"","cooked":""} tail
  body[5]: FunctionDeclaration[83,114]
    id: Identifier[92,93] name="q"
    body: BlockStatement[95,114]
      body: DoWhileStatement[96,113]
        body: BlockStatement[98,105]
          body: BreakStatement[99,104]
        test: Identifier[111,112] name="e"
```

## prints {"mode":"beautify"}: code

```
x = (() => -a)() ** 2;
x = (() => !a)().b;
x = (() => !a)()();
x = `${(() => !a)()}`;
x = (() => void a)()``;
function q() {
  do {
    break;
  } while (e);
}
```

## prints {"mode":"minify"}: code

```
x=(()=>-a)()**2;x=(()=>!a)().b;x=(()=>!a)()();x=`${(()=>!a)()}`;x=(()=>void a)()``;function q(){do{break}while(e)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=(-a)**2,x=(!a).b,x=(!a)(),x=`${!a}`,x=(void a)``;function q(){}
```

## prints {"mode":"copy"}: code

```
x=(()=>-a)()**2;x=(()=>!a)().b;x=(()=>!a)()();x=`${(()=>!a)()}`;x=(()=>void a)()``;function q(){do{break}while(e)}
```
