## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] ([14,15] )[15,16] {[16,17] return[17,23] new[24,27] .[27,28] name[28,34] }[34,35] ;[35,36] name[36,43] .[43,44] name[44,47] ([47,48] new[48,51] name[52,53] ([53,54] )[54,55] ==/!=/===/!==[55,58] name[58,59] )[59,60] ;[60,61] class[61,66] name[67,68] {[68,69] name[69,80] ([80,81] )[81,82] {[82,83] }[83,84] }[84,85] name[85,92] .[92,93] name[93,96] ([96,97] new[97,100] name[101,102] ([102,103] )[103,104] instanceof[105,115] name[116,117] )[117,118] ;[118,119] var[119,122] name[123,124] =[124,125] {[125,126] name[126,135] :[135,136] {[136,137] name[137,138] :[138,139] num[139,140] }[140,141] ,[141,142] name[142,143] ([143,144] )[144,145] {[145,146] return[146,152] super[153,158] .[158,159] name[159,160] }[160,161] ,[161,162] name[162,163] :[163,164] function[164,172] ([172,173] )[173,174] {[174,175] return[175,181] num[182,183] }[183,184] }[184,185] ;[185,186] name[186,193] .[193,194] name[194,197] ([197,198] name[198,199] .[199,200] name[200,201] ([201,202] )[202,203] ,[203,204] name[204,205] .[205,206] name[206,207] ([207,208] )[208,209] )[209,210] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="var"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,5] name="F"
      init: FunctionExpression[6,35]
        body: BlockStatement[16,35]
          body: ReturnStatement[17,34]
            argument: MetaProperty[24,34]
              meta: Identifier[24,27] name="new"
              property: Identifier[28,34] name="target"
  body[1]: ExpressionStatement[36,61]
    expression: CallExpression[36,60]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments: BinaryExpression[48,59] operator="==="
        left: NewExpression[48,55]
          callee: Identifier[52,53] name="F"
        right: Identifier[58,59] name="F"
  body[2]: ClassDeclaration[61,85]
    id: Identifier[67,68] name="C"
    body: ClassBody[68,85]
      body: MethodDefinition[69,84] kind="constructor"
        key: Identifier[69,80] name="constructor"
        value: FunctionExpression[80,84]
          body: BlockStatement[82,84]
  body[3]: ExpressionStatement[85,119]
    expression: CallExpression[85,118]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments: BinaryExpression[97,117] operator="instanceof"
        left: NewExpression[97,104]
          callee: Identifier[101,102] name="C"
        right: Identifier[116,117] name="C"
  body[4]: VariableDeclaration[119,186] kind="var"
    declarations: VariableDeclarator[123,185]
      id: Identifier[123,124] name="o"
      init: ObjectExpression[125,185]
        properties[0]: Property[126,141] kind="init"
          key: Identifier[126,135] name="__proto__"
          value: ObjectExpression[136,141]
            properties: Property[137,140] kind="init"
              key: Identifier[137,138] name="x"
              value: Literal[139,140] value=9 raw="9"
        properties[1]: Property[142,161] method kind="init"
          key: Identifier[142,143] name="f"
          value: FunctionExpression[143,161]
            body: BlockStatement[145,161]
              body: ReturnStatement[146,160]
                argument: MemberExpression[153,160]
                  object: Super[153,158]
                  property: Identifier[159,160] name="x"
        properties[2]: Property[162,184] kind="init"
          key: Identifier[162,163] name="g"
          value: FunctionExpression[164,184]
            body: BlockStatement[174,184]
              body: ReturnStatement[175,183]
                argument: Literal[182,183] value=1 raw="1"
  body[5]: ExpressionStatement[186,210]
    expression: CallExpression[186,210]
      callee: MemberExpression[186,197]
        object: Identifier[186,193] name="console"
        property: Identifier[194,197] name="log"
      arguments[0]: CallExpression[198,203]
        callee: MemberExpression[198,201]
          object: Identifier[198,199] name="o"
          property: Identifier[200,201] name="f"
      arguments[1]: CallExpression[204,209]
        callee: MemberExpression[204,207]
          object: Identifier[204,205] name="o"
          property: Identifier[206,207] name="g"
```

## prints {"mode":"beautify"}: code

```
var F =
  function() {
    return new.target;
  };
console.log(new F === F);
class C {
  constructor() {}
}
console.log(new C instanceof C);
var o =
  {
    __proto__: { x: 9 },
    f() {
      return super.x;
    },
    g: function() {
      return 1;
    }
  };
console.log(o.f(), o.g());
```

## prints {"mode":"minify"}: code

```
var F=function(){return new.target};console.log(new F===F);class C{constructor(){}}console.log(new C instanceof C);var o={__proto__:{x:9},f(){return super.x},g:function(){return 1}};console.log(o.f(),o.g());
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true,"arrows":true}}: code

```
var F=function(){return new.target};console.log(new F===F);class C{}console.log(new C instanceof C);var o={__proto__:{x:9},f(){return super.x},g:()=>1};console.log(o.f(),o.g());
```

## prints {"mode":"copy"}: code

```
var F=function(){return new.target};console.log(new F()===F);class C{constructor(){}}console.log(new C() instanceof C);var o={__proto__:{x:9},f(){return super.x},g:function(){return 1}};console.log(o.f(),o.g())

```
