## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] class[22,27] extends[28,35] ([36,37] ([37,38] )[38,39] =>[40,42] num[43,44] )[44,45] {[46,47] }[47,48] ,[48,49] name[50,51] =[52,53] class[54,59] extends[60,67] null[68,72] {[73,74] }[74,75] ,[75,76] name[77,78] =[79,80] class[81,86] {[87,88] [[89,90] name[90,91] ][91,92] =[93,94] num[95,96] }[97,98] ,[98,99] name[100,101] =[102,103] class[104,109] {[110,111] name[112,118] name[119,120] =[121,122] num[123,124] ;[124,125] name[126,127] ([127,128] )[128,129] {[129,130] }[130,131] }[132,133] ,[133,134] name[135,136] =[137,138] class[139,144] extends[145,152] name[153,159] {[160,161] }[161,162] ,[162,163] name[164,165] =[166,167] class[168,173] extends[174,181] ([182,183] name[183,188] function[189,197] ([197,198] )[198,199] {[199,200] }[200,201] )[201,202] {[203,204] }[204,205] ,[205,206] name[207,208] =[209,210] class[211,216] extends[217,224] {[225,226] }[226,227] {[228,229] }[229,230] ,[230,231] name[232,233] =[234,235] class[236,241] extends[242,249] ([250,251] function[251,259] *[259,260] ([260,261] )[261,262] {[262,263] }[263,264] )[264,265] {[266,267] }[267,268] ,[268,269] name[270,271] =[272,273] class[274,279] extends[280,287] num[288,289] {[290,291] }[291,292] ,[292,293] name[294,295] =[296,297] class[298,303] {[304,305] name[306,312] {[313,314] }[314,315] }[316,317] ,[317,318] name[319,320] =[321,322] class[323,328] {[329,330] name[331,337] {[338,339] name[340,341] ([341,342] )[342,343] }[344,345] }[346,347] ,[347,348] name[349,350] =[351,352] class[353,358] {[359,360] name[361,367] name[368,369] =[370,371] name[372,373] ([373,374] )[374,375] }[376,377] ;[377,378] }[379,380] end=380
```

## parses: tree

```
Program[0,380] sourceType="module"
  body: FunctionDeclaration[0,380]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,380]
      body: VariableDeclaration[14,378] kind="var"
        declarations[0]: VariableDeclarator[18,48]
          id: Identifier[18,19] name="a"
          init: ClassExpression[22,48]
            superClass: ArrowFunctionExpression[37,44] expression
              body: Literal[43,44] value=1 raw="1"
            body: ClassBody[46,48]
        declarations[1]: VariableDeclarator[50,75]
          id: Identifier[50,51] name="b"
          init: ClassExpression[54,75]
            superClass: Literal[68,72] raw="null"
            body: ClassBody[73,75]
        declarations[2]: VariableDeclarator[77,98]
          id: Identifier[77,78] name="d"
          init: ClassExpression[81,98]
            body: ClassBody[87,98]
              body: PropertyDefinition[89,96] computed
                key: Identifier[90,91] name="k"
                value: Literal[95,96] value=1 raw="1"
        declarations[3]: VariableDeclarator[100,133]
          id: Identifier[100,101] name="e"
          init: ClassExpression[104,133]
            body: ClassBody[110,133]
              body[0]: PropertyDefinition[112,125] static
                key: Identifier[119,120] name="x"
                value: Literal[123,124] value=1 raw="1"
              body[1]: MethodDefinition[126,131] kind="method"
                key: Identifier[126,127] name="m"
                value: FunctionExpression[127,131]
                  body: BlockStatement[129,131]
        declarations[4]: VariableDeclarator[135,162]
          id: Identifier[135,136] name="g"
          init: ClassExpression[139,162]
            superClass: Identifier[153,159] name="Object"
            body: ClassBody[160,162]
        declarations[5]: VariableDeclarator[164,205]
          id: Identifier[164,165] name="h"
          init: ClassExpression[168,205]
            superClass: FunctionExpression[183,201] async
              body: BlockStatement[199,201]
            body: ClassBody[203,205]
        declarations[6]: VariableDeclarator[207,230]
          id: Identifier[207,208] name="i"
          init: ClassExpression[211,230]
            superClass: ObjectExpression[225,227]
            body: ClassBody[228,230]
        declarations[7]: VariableDeclarator[232,268]
          id: Identifier[232,233] name="j"
          init: ClassExpression[236,268]
            superClass: FunctionExpression[251,264] generator
              body: BlockStatement[262,264]
            body: ClassBody[266,268]
        declarations[8]: VariableDeclarator[270,292]
          id: Identifier[270,271] name="l"
          init: ClassExpression[274,292]
            superClass: Literal[288,289] value=1 raw="1"
            body: ClassBody[290,292]
        declarations[9]: VariableDeclarator[294,317]
          id: Identifier[294,295] name="n"
          init: ClassExpression[298,317]
            body: ClassBody[304,317]
              body: StaticBlock[306,315]
        declarations[10]: VariableDeclarator[319,347]
          id: Identifier[319,320] name="p"
          init: ClassExpression[323,347]
            body: ClassBody[329,347]
              body: StaticBlock[331,345]
                body: ExpressionStatement[340,343]
                  expression: CallExpression[340,343]
                    callee: Identifier[340,341] name="q"
        declarations[11]: VariableDeclarator[349,377]
          id: Identifier[349,350] name="r"
          init: ClassExpression[353,377]
            body: ClassBody[359,377]
              body: PropertyDefinition[361,375] static
                key: Identifier[368,369] name="y"
                value: CallExpression[372,375]
                  callee: Identifier[372,373] name="q"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = class extends(() => 1){},
  b = class extends(null){},
  d =
    class {
      [k]=1;
    },
  e =
    class {
      static x=1;
      m() {}
    },
  g = class extends Object {},
  h = class extends async function() {} {},
  i = class extends({}){},
  j = class extends function*() {} {},
  l = class extends(1){},
  n =
    class {
      static {}
    },
  p =
    class {
      static {
        q();
      }
    },
  r =
    class {
      static y=q();
    };
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=class extends(()=>1){},b=class extends(null){},d=class{[k]=1},e=class{static x=1;m(){}},g=class extends Object{},h=class extends async function(){}{},i=class extends({}){},j=class extends function*(){}{},l=class extends(1){},n=class{static{}},p=class{static{q()}},r=class{static y=q()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){(class extends(()=>1){}),class{[k]=1},class extends Object{},class extends async function(){}{},class extends({}){},class extends function*(){}{},class extends(1){},class{static{q()}},class{static y=q()}}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = class extends (() => 1) {}, b = class extends null {}, d = class { [k] = 1 }, e = class { static x = 1; m(){} }, g = class extends Object {}, h = class extends (async function(){}) {}, i = class extends {} {}, j = class extends (function*(){}) {}, l = class extends 1 {}, n = class { static {} }, p = class { static { q() } }, r = class { static y = q() }; }
```
