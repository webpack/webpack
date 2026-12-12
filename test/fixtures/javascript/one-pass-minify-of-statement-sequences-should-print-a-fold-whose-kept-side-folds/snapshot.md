## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] ([8,9] )[9,10] {[10,11] name[11,18] .[18,19] name[19,22] ([22,23] this[23,27] ==/!=/===/!==[27,30] name[30,31] )[31,32] }[32,33] }[33,34] ;[34,35] function[35,43] name[44,45] ([45,46] )[46,47] {[47,48] name[48,55] .[55,56] name[56,59] ([59,60] string[60,63|61,62]="f" )[63,64] }[64,65] ([65,66] num[66,67] ||[67,69] ([69,70] num[70,71] &&[71,73] name[73,74] )[74,75] )[75,76] ([76,77] )[77,78] ;[78,79] ([79,80] num[80,81] ?[81,82] ([82,83] num[83,84] ?[84,85] name[85,86] :[86,87] name[87,88] )[88,89] :[89,90] name[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] ([95,96] num[96,97] ||[97,99] ([99,100] num[100,101] &&[101,103] name[103,104] )[104,105] )[105,106] .[106,107] name[107,108] ([108,109] )[109,110] ;[110,111] ([111,112] num[112,113] ||[113,115] ([115,116] num[116,117] &&[117,119] name[119,120] .[120,121] name[121,122] )[122,123] )[123,124] ([124,125] )[125,126] ;[126,127] new[127,130] ([130,131] num[131,132] ||[132,134] ([134,135] num[135,136] &&[136,138] name[138,139] )[139,140] )[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="var"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,34]
        properties: Property[7,33] method kind="init"
          key: Identifier[7,8] name="f"
          value: FunctionExpression[8,33]
            body: BlockStatement[10,33]
              body: ExpressionStatement[11,32]
                expression: CallExpression[11,32]
                  callee: MemberExpression[11,22]
                    object: Identifier[11,18] name="console"
                    property: Identifier[19,22] name="log"
                  arguments: BinaryExpression[23,31] operator="==="
                    left: ThisExpression[23,27]
                    right: Identifier[30,31] name="o"
  body[1]: FunctionDeclaration[35,65]
    id: Identifier[44,45] name="f"
    body: BlockStatement[47,65]
      body: ExpressionStatement[48,64]
        expression: CallExpression[48,64]
          callee: MemberExpression[48,59]
            object: Identifier[48,55] name="console"
            property: Identifier[56,59] name="log"
          arguments: Literal[60,63] value="f" raw="\"f\""
  body[2]: ExpressionStatement[65,79]
    expression: CallExpression[65,78]
      callee: LogicalExpression[66,75] operator="||"
        left: Literal[66,67] value=0 raw="0"
        right: LogicalExpression[70,74] operator="&&"
          left: Literal[70,71] value=1 raw="1"
          right: Identifier[73,74] name="f"
  body[3]: ExpressionStatement[79,95]
    expression: CallExpression[79,94]
      callee: ConditionalExpression[80,91]
        test: Literal[80,81] value=1 raw="1"
        consequent: ConditionalExpression[83,88]
          test: Literal[83,84] value=0 raw="0"
          consequent: Identifier[85,86] name="o"
          alternate: Identifier[87,88] name="f"
        alternate: Identifier[90,91] name="o"
  body[4]: ExpressionStatement[95,111]
    expression: CallExpression[95,110]
      callee: MemberExpression[95,108]
        object: LogicalExpression[96,105] operator="||"
          left: Literal[96,97] value=0 raw="0"
          right: LogicalExpression[100,104] operator="&&"
            left: Literal[100,101] value=1 raw="1"
            right: Identifier[103,104] name="o"
        property: Identifier[107,108] name="f"
  body[5]: ExpressionStatement[111,127]
    expression: CallExpression[111,126]
      callee: LogicalExpression[112,123] operator="||"
        left: Literal[112,113] value=0 raw="0"
        right: LogicalExpression[116,122] operator="&&"
          left: Literal[116,117] value=1 raw="1"
          right: MemberExpression[119,122]
            object: Identifier[119,120] name="o"
            property: Identifier[121,122] name="f"
  body[6]: ExpressionStatement[127,141]
    expression: NewExpression[127,141]
      callee: LogicalExpression[131,140] operator="||"
        left: Literal[131,132] value=0 raw="0"
        right: LogicalExpression[135,139] operator="&&"
          left: Literal[135,136] value=1 raw="1"
          right: Identifier[138,139] name="f"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    f() {
      console.log(this === o);
    }
  };
function f() {
  console.log("f");
}
(0 || 1 && f)();
(1 ? 0 ? o : f : o)();
(0 || 1 && o).f();
(0 || 1 && o.f)();
new (0 || 1 && f);
```

## prints {"mode":"minify"}: code

```
var o={f(){console.log(this===o)}};function f(){console.log("f")}(0||1&&f)();(1?0?o:f:o)();(0||1&&o).f();(0||1&&o.f)();new(0||1&&f);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={f(){console.log(this===o)}};function f(){console.log("f")}f(),f(),o.f(),(0,o.f)(),new f;
```

## prints {"mode":"copy"}: code

```
var o={f(){console.log(this===o)}};function f(){console.log("f")}(0||(1&&f))();(1?(0?o:f):o)();(0||(1&&o)).f();(0||(1&&o.f))();new(0||(1&&f))
```
