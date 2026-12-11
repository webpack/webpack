## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] true[10,14] ;[14,15] var[16,19] name[20,22] =[23,24] false[25,30] ;[30,31] name[32,39] .[39,40] name[40,43] ([43,44] true[44,48] .[48,49] name[49,57] ,[57,58] false[59,64] .[64,65] name[65,72] ,[72,73] true[74,78] [[78,79] string[79,92|80,91]="constructor" ][92,93] ==/!=/===/!==[94,97] name[98,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] name[120,123] .[123,124] name[124,131] ([131,132] )[132,133] ,[133,134] name[135,137] .[137,138] name[138,145] ([145,146] )[146,147] ,[147,148] ([149,150] true[150,154] )[154,155] .[155,156] name[156,167] .[167,168] name[168,172] )[172,173] ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,193] ([193,194] name[194,197] **[198,200] num[201,202] )[202,203] ,[203,204] typeof[205,211] new[212,215] name[216,223] ([223,224] name[224,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,7] name="yes"
      init: Literal[10,14] value=true raw="true"
  body[1]: VariableDeclaration[16,31] kind="var"
    declarations: VariableDeclarator[20,30]
      id: Identifier[20,22] name="no"
      init: Literal[25,30] value=false raw="false"
  body[2]: ExpressionStatement[32,107]
    expression: CallExpression[32,106]
      callee: MemberExpression[32,43]
        object: Identifier[32,39] name="console"
        property: Identifier[40,43] name="log"
      arguments[0]: MemberExpression[44,57]
        object: Literal[44,48] value=true raw="true"
        property: Identifier[49,57] name="toString"
      arguments[1]: MemberExpression[59,72]
        object: Literal[59,64] value=false raw="false"
        property: Identifier[65,72] name="valueOf"
      arguments[2]: BinaryExpression[74,105] operator="==="
        left: MemberExpression[74,93] computed
          object: Literal[74,78] value=true raw="true"
          property: Literal[79,92] value="constructor" raw="\"constructor\""
        right: Identifier[98,105] name="Boolean"
  body[3]: ExpressionStatement[108,174]
    expression: CallExpression[108,173]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments[0]: CallExpression[120,133]
        callee: MemberExpression[120,131]
          object: Identifier[120,123] name="yes"
          property: Identifier[124,131] name="valueOf"
      arguments[1]: CallExpression[135,147]
        callee: MemberExpression[135,145]
          object: Identifier[135,137] name="no"
          property: Identifier[138,145] name="valueOf"
      arguments[2]: MemberExpression[149,172]
        object: MemberExpression[149,167]
          object: Literal[150,154] value=true raw="true"
          property: Identifier[156,167] name="constructor"
        property: Identifier[168,172] name="name"
  body[4]: ExpressionStatement[175,230]
    expression: CallExpression[175,229]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: CallExpression[187,203]
        callee: Identifier[187,193] name="String"
        arguments: BinaryExpression[194,202] operator="**"
          left: Identifier[194,197] name="yes"
          right: Literal[201,202] value=2 raw="2"
      arguments[1]: UnaryExpression[205,228] prefix operator="typeof"
        argument: NewExpression[212,228]
          callee: Identifier[216,223] name="Boolean"
          arguments: Identifier[224,227] name="yes"
```

## prints {"mode":"beautify"}: code

```
var yes = true;
var no = false;
console.log(true.toString, false.valueOf, true["constructor"] === Boolean);
console.log(yes.valueOf(), no.valueOf(), true.constructor.name);
console.log(String(yes ** 2), typeof new Boolean(yes));
```

## prints {"mode":"minify"}: code

```
var yes=true;var no=false;console.log(true.toString,false.valueOf,true["constructor"]===Boolean);console.log(yes.valueOf(),no.valueOf(),true.constructor.name);console.log(String(yes**2),typeof new Boolean(yes));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log((!0).toString,(!1).valueOf,(!0).constructor===Boolean),console.log(!0,!1,(!0).constructor.name),console.log("1",typeof new Boolean(!0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var yes=!0,no=!1;console.log((!0).toString,(!1).valueOf,(!0).constructor===Boolean),console.log(yes.valueOf(),no.valueOf(),(!0).constructor.name),console.log(String(yes**2),typeof new Boolean(yes));
```

## prints {"mode":"copy"}: code

```
var yes = true;
var no = false;
console.log(true.toString, false.valueOf, true["constructor"] === Boolean);
console.log(yes.valueOf(), no.valueOf(), (true).constructor.name);
console.log(String(yes ** 2), typeof new Boolean(yes));

```
