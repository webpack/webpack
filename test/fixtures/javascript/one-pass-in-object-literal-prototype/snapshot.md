## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] new[13,16] name[17,22] ([22,23] {[23,24] }[24,25] ,[25,26] {[27,28] name[29,32] ([32,33] name[33,39] ,[39,40] name[41,44] )[44,45] {[46,47] name[48,55] .[55,56] name[56,59] ([59,60] string[60,66|61,65]="trap" ,[66,67] name[68,71] )[71,72] ;[72,73] return[74,80] true[81,85] ;[85,86] }[87,88] }[89,90] )[90,91] ;[91,92] string[93,96|94,95]="x" in[97,99] {[100,101] name[102,111] :[111,112] name[113,117] }[118,119] ;[119,120] string[121,124|122,123]="y" in[125,127] {[128,129] string[130,141|131,140]="__proto__" :[141,142] name[143,147] }[148,149] ;[149,150] name[151,154] name[155,161] =[162,163] {[164,165] name[166,167] :[167,168] num[169,170] }[171,172] ;[172,173] name[174,180] .[180,181] name[181,195] ([195,196] name[196,202] ,[202,203] name[204,208] )[208,209] ;[209,210] string[211,214|212,213]="z" in[215,217] name[218,224] ;[224,225] name[226,229] name[230,236] =[237,238] {[239,240] name[241,242] :[242,243] num[244,245] }[246,247] ;[247,248] function[249,257] name[258,262] ([262,263] name[263,264] )[264,265] {[266,267] name[268,275] .[275,276] name[276,290] ([290,291] name[291,292] ,[292,293] name[294,298] )[298,299] ;[299,300] }[301,302] name[303,307] ([307,308] name[308,314] )[314,315] ;[315,316] string[317,320|318,319]="w" in[321,323] name[324,330] ;[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="module"
  body[0]: VariableDeclaration[0,92] kind="const"
    declarations: VariableDeclarator[6,91]
      id: Identifier[6,10] name="trap"
      init: NewExpression[13,91]
        callee: Identifier[17,22] name="Proxy"
        arguments[0]: ObjectExpression[23,25]
        arguments[1]: ObjectExpression[27,90]
          properties: Property[29,88] method kind="init"
            key: Identifier[29,32] name="has"
            value: FunctionExpression[32,88]
              params[0]: Identifier[33,39] name="target"
              params[1]: Identifier[41,44] name="key"
              body: BlockStatement[46,88]
                body[0]: ExpressionStatement[48,73]
                  expression: CallExpression[48,72]
                    callee: MemberExpression[48,59]
                      object: Identifier[48,55] name="console"
                      property: Identifier[56,59] name="log"
                    arguments[0]: Literal[60,66] value="trap" raw="\"trap\""
                    arguments[1]: Identifier[68,71] name="key"
                body[1]: ReturnStatement[74,86]
                  argument: Literal[81,85] value=true raw="true"
  body[1]: ExpressionStatement[93,120]
    expression: BinaryExpression[93,119] operator="in"
      left: Literal[93,96] value="x" raw="\"x\""
      right: ObjectExpression[100,119]
        properties: Property[102,117] kind="init"
          key: Identifier[102,111] name="__proto__"
          value: Identifier[113,117] name="trap"
  body[2]: ExpressionStatement[121,150]
    expression: BinaryExpression[121,149] operator="in"
      left: Literal[121,124] value="y" raw="\"y\""
      right: ObjectExpression[128,149]
        properties: Property[130,147] kind="init"
          key: Literal[130,141] value="__proto__" raw="\"__proto__\""
          value: Identifier[143,147] name="trap"
  body[3]: VariableDeclaration[151,173] kind="let"
    declarations: VariableDeclarator[155,172]
      id: Identifier[155,161] name="handed"
      init: ObjectExpression[164,172]
        properties: Property[166,170] kind="init"
          key: Identifier[166,167] name="a"
          value: Literal[169,170] value=1 raw="1"
  body[4]: ExpressionStatement[174,210]
    expression: CallExpression[174,209]
      callee: MemberExpression[174,195]
        object: Identifier[174,180] name="Object"
        property: Identifier[181,195] name="setPrototypeOf"
      arguments[0]: Identifier[196,202] name="handed"
      arguments[1]: Identifier[204,208] name="trap"
  body[5]: ExpressionStatement[211,225]
    expression: BinaryExpression[211,224] operator="in"
      left: Literal[211,214] value="z" raw="\"z\""
      right: Identifier[218,224] name="handed"
  body[6]: VariableDeclaration[226,248] kind="let"
    declarations: VariableDeclarator[230,247]
      id: Identifier[230,236] name="passed"
      init: ObjectExpression[239,247]
        properties: Property[241,245] kind="init"
          key: Identifier[241,242] name="a"
          value: Literal[244,245] value=1 raw="1"
  body[7]: FunctionDeclaration[249,302]
    id: Identifier[258,262] name="give"
    params: Identifier[263,264] name="p"
    body: BlockStatement[266,302]
      body: ExpressionStatement[268,300]
        expression: CallExpression[268,299]
          callee: MemberExpression[268,290]
            object: Identifier[268,275] name="Reflect"
            property: Identifier[276,290] name="setPrototypeOf"
          arguments[0]: Identifier[291,292] name="p"
          arguments[1]: Identifier[294,298] name="trap"
  body[8]: ExpressionStatement[303,316]
    expression: CallExpression[303,315]
      callee: Identifier[303,307] name="give"
      arguments: Identifier[308,314] name="passed"
  body[9]: ExpressionStatement[317,331]
    expression: BinaryExpression[317,330] operator="in"
      left: Literal[317,320] value="w" raw="\"w\""
      right: Identifier[324,330] name="passed"
```

## prints {"mode":"beautify"}: code

```
const trap =
  new Proxy(
    {},
    {
      has(target, key) {
        console.log("trap", key);
        return true;
      },
    }
  );
"x" in { __proto__: trap };
"y" in { __proto__: trap };
let handed = { a: 1 };
Object.setPrototypeOf(handed, trap);
"z" in handed;
let passed = { a: 1 };
function give(p) {
  Reflect.setPrototypeOf(p, trap);
}
give(passed);
"w" in passed;
```

## prints {"mode":"minify"}: code

```
const trap=new Proxy({},{has(target,key){console.log("trap",key);return true}});"x"in{__proto__:trap};"y"in{__proto__:trap};let handed={a:1};Object.setPrototypeOf(handed,trap);"z"in handed;let passed={a:1};function give(p){Reflect.setPrototypeOf(p,trap)}give(passed);"w"in passed;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let trap=new Proxy({},{has(target,key){return console.log("trap",key),!0}});"x"in{__proto__:trap},"y"in{__proto__:trap};let handed={a:1};Object.setPrototypeOf(handed,trap),"z"in handed;let passed={a:1};Reflect.setPrototypeOf(passed,trap),"w"in passed;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const trap=new Proxy({},{has(target,key){return console.log("trap",key),!0}});"x"in{__proto__:trap},"y"in{__proto__:trap};let handed={a:1};Object.setPrototypeOf(handed,trap),"z"in handed;let passed={a:1};function give(p){Reflect.setPrototypeOf(p,trap)}give(passed),"w"in passed;
```

## prints {"mode":"copy"}: code

```
const trap = new Proxy({}, { has(target, key) { console.log("trap", key); return true; } });
"x" in { __proto__: trap };
"y" in { "__proto__": trap };
let handed = { a: 1 };
Object.setPrototypeOf(handed, trap);
"z" in handed;
let passed = { a: 1 };
function give(p) { Reflect.setPrototypeOf(p, trap); }
give(passed);
"w" in passed;

```
