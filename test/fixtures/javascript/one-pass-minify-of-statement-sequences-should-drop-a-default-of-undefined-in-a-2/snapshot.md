## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,19] ([19,20] name[20,21] =[21,22] void[22,26] num[27,28] )[28,29] {[29,30] }[30,31] name[31,32] ([32,33] name[33,34] =[34,35] void[35,39] num[40,41] )[41,42] {[42,43] }[43,44] }[44,45] var[45,48] name[49,50] =[50,51] {[51,52] name[52,53] ([53,54] name[54,55] =[55,56] void[56,60] num[61,62] )[62,63] {[63,64] }[64,65] ,[65,66] name[66,69] name[70,71] ([71,72] name[72,73] =[73,74] void[74,78] num[79,80] )[80,81] {[81,82] }[82,83] }[83,84] ;[84,85] name[85,92] .[92,93] name[93,96] ([96,97] name[97,98] .[98,99] name[99,105] ,[105,106] name[106,107] .[107,108] name[108,117] .[117,118] name[118,119] .[119,120] name[120,126] ,[126,127] name[127,128] .[128,129] name[129,130] .[130,131] name[131,137] ,[137,138] name[138,144] .[144,145] name[145,169] ([169,170] name[170,171] ,[171,172] string[172,175|173,174]="s" )[175,176] .[176,177] name[177,180] .[180,181] name[181,187] )[187,188] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: ClassDeclaration[0,45]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,45]
      body[0]: MethodDefinition[8,31] kind="constructor"
        key: Identifier[8,19] name="constructor"
        value: FunctionExpression[19,31]
          params: AssignmentPattern[20,28]
            left: Identifier[20,21] name="a"
            right: UnaryExpression[22,28] prefix operator="void"
              argument: Literal[27,28] value=0 raw="0"
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[31,44] kind="method"
        key: Identifier[31,32] name="m"
        value: FunctionExpression[32,44]
          params: AssignmentPattern[33,41]
            left: Identifier[33,34] name="a"
            right: UnaryExpression[35,41] prefix operator="void"
              argument: Literal[40,41] value=0 raw="0"
          body: BlockStatement[42,44]
  body[1]: VariableDeclaration[45,85] kind="var"
    declarations: VariableDeclarator[49,84]
      id: Identifier[49,50] name="o"
      init: ObjectExpression[51,84]
        properties[0]: Property[52,65] method kind="init"
          key: Identifier[52,53] name="m"
          value: FunctionExpression[53,65]
            params: AssignmentPattern[54,62]
              left: Identifier[54,55] name="a"
              right: UnaryExpression[56,62] prefix operator="void"
                argument: Literal[61,62] value=0 raw="0"
            body: BlockStatement[63,65]
        properties[1]: Property[66,83] kind="set"
          key: Identifier[70,71] name="s"
          value: FunctionExpression[71,83]
            params: AssignmentPattern[72,80]
              left: Identifier[72,73] name="a"
              right: UnaryExpression[74,80] prefix operator="void"
                argument: Literal[79,80] value=0 raw="0"
            body: BlockStatement[81,83]
  body[2]: ExpressionStatement[85,188]
    expression: CallExpression[85,188]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments[0]: MemberExpression[97,105]
        object: Identifier[97,98] name="A"
        property: Identifier[99,105] name="length"
      arguments[1]: MemberExpression[106,126]
        object: MemberExpression[106,119]
          object: MemberExpression[106,117]
            object: Identifier[106,107] name="A"
            property: Identifier[108,117] name="prototype"
          property: Identifier[118,119] name="m"
        property: Identifier[120,126] name="length"
      arguments[2]: MemberExpression[127,137]
        object: MemberExpression[127,130]
          object: Identifier[127,128] name="o"
          property: Identifier[129,130] name="m"
        property: Identifier[131,137] name="length"
      arguments[3]: MemberExpression[138,187]
        object: MemberExpression[138,180]
          object: CallExpression[138,176]
            callee: MemberExpression[138,169]
              object: Identifier[138,144] name="Object"
              property: Identifier[145,169] name="getOwnPropertyDescriptor"
            arguments[0]: Identifier[170,171] name="o"
            arguments[1]: Literal[172,175] value="s" raw="\"s\""
          property: Identifier[177,180] name="set"
        property: Identifier[181,187] name="length"
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor(a = void 0) {}
  m(a = void 0) {}
}
var o = { m(a = void 0) {}, set s(a = void 0) {} };
console.log(
  A.length,
  A.prototype.m.length,
  o.m.length,
  Object.getOwnPropertyDescriptor(o, "s").set.length
);
```

## prints {"mode":"minify"}: code

```
class A{constructor(a=void 0){}m(a=void 0){}}var o={m(a=void 0){},set s(a=void 0){}};console.log(A.length,A.prototype.m.length,o.m.length,Object.getOwnPropertyDescriptor(o,"s").set.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class A{constructor(){}m(){}}var o={m(){},set s(a=void 0){}};console.log(A.length,A.prototype.m.length,o.m.length,Object.getOwnPropertyDescriptor(o,"s").set.length);
```

## prints {"mode":"copy"}: code

```
class A{constructor(a=void 0){}m(a=void 0){}}var o={m(a=void 0){},set s(a=void 0){}};console.log(A.length,A.prototype.m.length,o.m.length,Object.getOwnPropertyDescriptor(o,"s").set.length)
```
