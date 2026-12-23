## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] class[13,18] {[19,20] name[21,27] name[28,29] ([29,30] name[30,31] =[32,33] num[34,35] /[36,37] num[38,39] )[39,40] {[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] }[55,56] )[56,57] .[57,58] name[58,59] =[60,61] num[62,63] )[63,64] ;[64,65] var[66,69] name[70,74] =[75,76] ([77,78] class[78,83] name[84,85] {[86,87] }[87,88] )[88,89] .[89,90] name[90,94] ;[94,95] var[96,99] name[100,106] =[107,108] ([109,110] class[110,115] {[116,117] name[118,124] name[125,126] ([126,127] )[127,128] {[129,130] return[131,137] num[138,139] ;[139,140] }[141,142] }[143,144] )[144,145] .[145,146] name[146,147] ([147,148] )[148,149] ;[149,150] var[151,154] name[155,159] =[160,161] new[162,165] ([166,167] class[167,172] {[173,174] name[175,186] ([186,187] )[187,188] {[189,190] this[191,195] .[195,196] name[196,197] =[198,199] num[200,201] ;[201,202] }[203,204] }[205,206] )[206,207] ([207,208] )[208,209] .[209,210] name[210,211] ;[211,212] var[213,216] name[217,222] =[223,224] class[225,230] {[231,232] }[232,233] ;[233,234] name[235,242] .[242,243] name[243,246] ([246,247] typeof[247,253] name[254,258] ,[258,259] name[260,266] ,[266,267] name[268,272] ,[272,273] typeof[274,280] name[281,286] ,[286,287] ([288,289] function[289,297] ([298,299] )[299,300] {[301,302] }[302,303] )[303,304] .[304,305] name[305,311] )[311,312] ;[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body[0]: ExpressionStatement[0,65]
    expression: CallExpression[0,64]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: AssignmentExpression[12,63] operator="="
        left: MemberExpression[12,59]
          object: ClassExpression[13,56]
            body: ClassBody[19,56]
              body: MethodDefinition[21,54] static kind="method"
                key: Identifier[28,29] name="f"
                value: FunctionExpression[29,54]
                  params: AssignmentPattern[30,39]
                    left: Identifier[30,31] name="a"
                    right: BinaryExpression[34,39] operator="/"
                      left: Literal[34,35] value=1 raw="1"
                      right: Literal[38,39] value=2 raw="2"
                  body: BlockStatement[41,54]
                    body: ReturnStatement[43,52]
                      argument: Identifier[50,51] name="a"
          property: Identifier[58,59] name="b"
        right: Literal[62,63] value=2 raw="2"
  body[1]: VariableDeclaration[66,95] kind="var"
    declarations: VariableDeclarator[70,94]
      id: Identifier[70,74] name="name"
      init: MemberExpression[77,94]
        object: ClassExpression[78,88]
          id: Identifier[84,85] name="A"
          body: ClassBody[86,88]
        property: Identifier[90,94] name="name"
  body[2]: VariableDeclaration[96,150] kind="var"
    declarations: VariableDeclarator[100,149]
      id: Identifier[100,106] name="called"
      init: CallExpression[109,149]
        callee: MemberExpression[109,147]
          object: ClassExpression[110,144]
            body: ClassBody[116,144]
              body: MethodDefinition[118,142] static kind="method"
                key: Identifier[125,126] name="f"
                value: FunctionExpression[126,142]
                  body: BlockStatement[129,142]
                    body: ReturnStatement[131,140]
                      argument: Literal[138,139] value=3 raw="3"
          property: Identifier[146,147] name="f"
  body[3]: VariableDeclaration[151,212] kind="var"
    declarations: VariableDeclarator[155,211]
      id: Identifier[155,159] name="made"
      init: MemberExpression[162,211]
        object: NewExpression[162,209]
          callee: ClassExpression[167,206]
            body: ClassBody[173,206]
              body: MethodDefinition[175,204] kind="constructor"
                key: Identifier[175,186] name="constructor"
                value: FunctionExpression[186,204]
                  body: BlockStatement[189,204]
                    body: ExpressionStatement[191,202]
                      expression: AssignmentExpression[191,201] operator="="
                        left: MemberExpression[191,197]
                          object: ThisExpression[191,195]
                          property: Identifier[196,197] name="a"
                        right: Literal[200,201] value=4 raw="4"
        property: Identifier[210,211] name="a"
  body[4]: VariableDeclaration[213,234] kind="var"
    declarations: VariableDeclarator[217,233]
      id: Identifier[217,222] name="plain"
      init: ClassExpression[225,233]
        body: ClassBody[231,233]
  body[5]: ExpressionStatement[235,313]
    expression: CallExpression[235,312]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments[0]: UnaryExpression[247,258] prefix operator="typeof"
        argument: Identifier[254,258] name="name"
      arguments[1]: Identifier[260,266] name="called"
      arguments[2]: Identifier[268,272] name="made"
      arguments[3]: UnaryExpression[274,286] prefix operator="typeof"
        argument: Identifier[281,286] name="plain"
      arguments[4]: MemberExpression[288,311]
        object: FunctionExpression[289,303]
          body: BlockStatement[301,303]
        property: Identifier[305,311] name="length"
```

## prints {"mode":"beautify"}: code

```
console.log(
  class {
    static f(a = 1 / 2) {
      return a;
    }
  }.b =
    2
);
var name = class A {}.name;
var called =
  class {
    static f() {
      return 3;
    }
  }.f();
var made =
  (
    new class {
      constructor() {
        this.a = 4;
      }
    }()
  ).a;
var plain = class {};
console.log(typeof name, called, made, typeof plain, function () {}.length);
```

## prints {"mode":"minify"}: code

```
console.log(class{static f(a=1/2){return a}}.b=2);var name=class A{}.name;var called=class{static f(){return 3}}.f();var made=(new class{constructor(){this.a=4}}).a;var plain=class{};console.log(typeof name,called,made,typeof plain,function(){}.length);
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"webkit":true}}: code

```
console.log((class{static f(a=.5){return a}}).b=2);var name=(class{}).name,called=(class{static f(){return 3}}).f(),made=(new class{constructor(){this.a=4}}).a,plain=class{};console.log(typeof name,called,made,typeof plain,0);
```

## prints {"mode":"copy"}: code

```
console.log((class { static f(a = 1 / 2) { return a; } }).b = 2);
var name = (class A {}).name;
var called = (class { static f() { return 3; } }).f();
var made = new (class { constructor() { this.a = 4; } })().a;
var plain = class {};
console.log(typeof name, called, made, typeof plain, (function () {}).length);

```
