## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] .[4,5] name[5,6] ;[6,7] ([7,8] {[8,9] name[9,10] :[10,11] num[11,12] }[12,13] )[13,14] ;[14,15] name[15,16] =[16,17] {[17,18] name[18,19] ([19,20] )[20,21] {[21,22] }[22,23] }[23,24] ;[24,25] function[25,33] *[33,34] name[34,35] ([35,36] )[36,37] {[37,38] name[38,43] name[44,45] }[45,46] name[46,47] ++/--[47,49] ;[49,50] name[50,51] =[51,52] {[52,53] name[53,54] :[54,55] name[55,56] }[56,57] ;[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: ChainExpression[0,6]
      expression: MemberExpression[0,6]
        object: MemberExpression[0,4] optional
          object: Identifier[0,1] name="a"
          property: Identifier[3,4] name="b"
        property: Identifier[5,6] name="c"
  body[1]: ExpressionStatement[7,15]
    expression: ObjectExpression[8,13]
      properties: Property[9,12] kind="init"
        key: Identifier[9,10] name="d"
        value: Literal[11,12] value=1 raw="1"
  body[2]: ExpressionStatement[15,25]
    expression: AssignmentExpression[15,24] operator="="
      left: Identifier[15,16] name="x"
      right: ObjectExpression[17,24]
        properties: Property[18,23] method kind="init"
          key: Identifier[18,19] name="e"
          value: FunctionExpression[19,23]
            body: BlockStatement[21,23]
  body[3]: FunctionDeclaration[25,46] generator
    id: Identifier[34,35] name="f"
    body: BlockStatement[37,46]
      body: ExpressionStatement[38,45]
        expression: YieldExpression[38,45]
          argument: Identifier[44,45] name="g"
  body[4]: ExpressionStatement[46,50]
    expression: UpdateExpression[46,49] operator="++"
      argument: Identifier[46,47] name="a"
  body[5]: ExpressionStatement[50,58]
    expression: AssignmentExpression[50,57] operator="="
      left: Identifier[50,51] name="h"
      right: ObjectExpression[52,57]
        properties: Property[53,56] kind="init"
          key: Identifier[53,54] name="i"
          value: Identifier[55,56] name="i"
```

## prints {"mode":"beautify"}: code

```
a?.b.c;
({ d: 1 });
x = { e() {} };
function* f() {
  yield g;
}
a++;
h = { i: i };
```

## prints {"mode":"minify"}: code

```
a?.b.c;({d:1});x={e(){}};function*f(){yield g}a++;h={i:i};
```

## prints {"mode":"copy"}: code

```
a?.b.c;({d:1});x={e(){}};function*f(){yield g}a++;h={i:i};
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression","Property","YieldExpression","UpdateExpression"],"exit":false,"at":[{"type":"MemberExpression","source":"a?.b.c","do":"setFlag","args":[{"Flag":"optional"},true]},{"type":"MemberExpression","nth":1,"do":"setFlag","args":[{"Flag":"computed"},true]},{"type":"Property","source":"e(){}","do":"setFlag","args":[{"Flag":"method"},false]},{"type":"YieldExpression","do":"setFlag","args":[{"Flag":"delegate"},true]},{"type":"UpdateExpression","do":"setFlag","args":[{"Flag":"prefix"},true]},{"type":"Property","source":"i:i","do":"setFlag","args":[{"Flag":"shorthand"},true]}]}}: code

```
a?.[b]?.c;({d:1});x={e:function(){}};function*f(){yield*g}++a;h={i};
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression","Property","YieldExpression","UpdateExpression"],"exit":false,"at":[{"type":"MemberExpression","source":"a?.b.c","do":"setFlag","args":[{"Flag":"optional"},true]},{"type":"MemberExpression","nth":1,"do":"setFlag","args":[{"Flag":"computed"},true]},{"type":"Property","source":"e(){}","do":"setFlag","args":[{"Flag":"method"},false]},{"type":"YieldExpression","do":"setFlag","args":[{"Flag":"delegate"},true]},{"type":"UpdateExpression","do":"setFlag","args":[{"Flag":"prefix"},true]},{"type":"Property","source":"i:i","do":"setFlag","args":[{"Flag":"shorthand"},true]}]}}: visits

```
MemberExpression[0,6] !setFlag
MemberExpression[0,4] !setFlag
Property[9,12]
Property[18,23] !setFlag
YieldExpression[38,45] !setFlag
UpdateExpression[46,49] !setFlag
Property[53,56] !setFlag
```
