## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] }[13,14] class[15,20] name[21,27] {[28,29] }[29,30] class[31,36] name[37,42] {[43,44] name[46,51] ([51,52] )[52,53] {[54,55] return[58,64] num[65,66] ;[66,67] }[69,70] }[71,72] name[73,80] .[80,81] name[81,84] ([84,85] typeof[85,91] new[92,95] name[96,101] ([101,102] )[102,103] ,[103,104] new[105,108] name[109,114] ([114,115] )[115,116] .[116,117] name[117,122] ([122,123] )[123,124] )[124,125] ;[125,126] class[127,132] name[133,139] {[140,141] }[141,142] name[143,150] .[150,151] name[151,154] ([154,155] new[155,158] name[159,165] ([165,166] )[166,167] instanceof[168,178] name[179,185] )[185,186] ;[186,187] class[188,193] name[194,200] {[201,202] }[202,203] class[204,209] name[210,214] extends[215,222] name[223,229] {[230,231] }[231,232] name[233,240] .[240,241] name[241,244] ([244,245] new[245,248] name[249,255] ([255,256] )[256,257] instanceof[258,268] name[269,275] ,[275,276] new[277,280] name[281,285] ([285,286] )[286,287] instanceof[288,298] name[299,305] )[305,306] ;[306,307] class[308,313] name[314,318] {[319,320] }[320,321] end=322
```

## parses: tree

```
Program[0,322] sourceType="module"
  body[0]: ClassDeclaration[0,14]
    id: Identifier[6,11] name="First"
    body: ClassBody[12,14]
  body[1]: ClassDeclaration[15,30]
    id: Identifier[21,27] name="Unread"
    body: ClassBody[28,30]
  body[2]: ClassDeclaration[31,72]
    id: Identifier[37,42] name="Third"
    body: ClassBody[43,72]
      body: MethodDefinition[46,70] kind="method"
        key: Identifier[46,51] name="value"
        value: FunctionExpression[51,70]
          body: BlockStatement[54,70]
            body: ReturnStatement[58,67]
              argument: Literal[65,66] value=3 raw="3"
  body[3]: ExpressionStatement[73,126]
    expression: CallExpression[73,125]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments[0]: UnaryExpression[85,103] prefix operator="typeof"
        argument: NewExpression[92,103]
          callee: Identifier[96,101] name="First"
      arguments[1]: CallExpression[105,124]
        callee: MemberExpression[105,122]
          object: NewExpression[105,116]
            callee: Identifier[109,114] name="Third"
          property: Identifier[117,122] name="value"
  body[4]: ClassDeclaration[127,142]
    id: Identifier[133,139] name="Fourth"
    body: ClassBody[140,142]
  body[5]: ExpressionStatement[143,187]
    expression: CallExpression[143,186]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: BinaryExpression[155,185] operator="instanceof"
        left: NewExpression[155,167]
          callee: Identifier[159,165] name="Fourth"
        right: Identifier[179,185] name="Object"
  body[6]: ClassDeclaration[188,203]
    id: Identifier[194,200] name="Before"
    body: ClassBody[201,203]
  body[7]: ClassDeclaration[204,232]
    id: Identifier[210,214] name="Heir"
    superClass: Identifier[223,229] name="Object"
    body: ClassBody[230,232]
  body[8]: ExpressionStatement[233,307]
    expression: CallExpression[233,306]
      callee: MemberExpression[233,244]
        object: Identifier[233,240] name="console"
        property: Identifier[241,244] name="log"
      arguments[0]: BinaryExpression[245,275] operator="instanceof"
        left: NewExpression[245,257]
          callee: Identifier[249,255] name="Before"
        right: Identifier[269,275] name="Object"
      arguments[1]: BinaryExpression[277,305] operator="instanceof"
        left: NewExpression[277,287]
          callee: Identifier[281,285] name="Heir"
        right: Identifier[299,305] name="Object"
  body[9]: ClassDeclaration[308,321]
    id: Identifier[314,318] name="Last"
    body: ClassBody[319,321]
```

## prints {"mode":"beautify"}: code

```
class First {}
class Unread {}
class Third {
  value() {
    return 3;
  }
}
console.log(typeof new First(), (new Third()).value());
class Fourth {}
console.log(new Fourth() instanceof Object);
class Before {}
class Heir extends Object {}
console.log(new Before() instanceof Object, new Heir() instanceof Object);
class Last {}
```

## prints {"mode":"minify"}: code

```
class First{}class Unread{}class Third{value(){return 3}}console.log(typeof new First,(new Third).value());class Fourth{}console.log(new Fourth instanceof Object);class Before{}class Heir extends Object{}console.log(new Before instanceof Object,new Heir instanceof Object);class Last{}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(typeof new class{},(new class{value(){return 3}}).value()),console.log(new class{}instanceof Object);class Before{}class Heir extends Object{}console.log(new Before instanceof Object,new Heir instanceof Object);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class First{}class Unread{}class Third{value(){return 3}}console.log(typeof new First,(new Third).value());class Fourth{}console.log(new Fourth instanceof Object);class Before{}class Heir extends Object{}console.log(new Before instanceof Object,new Heir instanceof Object);class Last{}
```

## prints {"mode":"copy"}: code

```
class First {}
class Unread {}
class Third {
	value() {
		return 3;
	}
}
console.log(typeof new First(), new Third().value());
class Fourth {}
console.log(new Fourth() instanceof Object);
class Before {}
class Heir extends Object {}
console.log(new Before() instanceof Object, new Heir() instanceof Object);
class Last {}

```
