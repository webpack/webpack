## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] num[6,7] ||[7,9] function[9,17] ([17,18] )[18,19] {[19,20] name[20,27] .[27,28] name[28,31] ([31,32] num[32,33] )[33,34] }[34,35] .[35,36] name[36,40] ([40,41] )[41,42] ;[42,43] num[43,44] &&[44,46] {[46,47] name[47,48] ([48,49] )[49,50] {[50,51] name[51,58] .[58,59] name[59,62] ([62,63] num[63,64] )[64,65] }[65,66] }[66,67] .[67,68] name[68,69] ([69,70] )[70,71] ;[71,72] name[72,73] =[73,74] num[74,75] ||[75,77] function[77,85] ([85,86] )[86,87] {[87,88] return[88,94] num[95,96] }[96,97] .[97,98] name[98,102] ([102,103] )[103,104] ;[104,105] name[105,112] .[112,113] name[113,116] ([116,117] name[117,118] )[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExpressionStatement[6,43]
    expression: LogicalExpression[6,42] operator="||"
      left: Literal[6,7] value=0 raw="0"
      right: CallExpression[9,42]
        callee: MemberExpression[9,40]
          object: FunctionExpression[9,35]
            body: BlockStatement[19,35]
              body: ExpressionStatement[20,34]
                expression: CallExpression[20,34]
                  callee: MemberExpression[20,31]
                    object: Identifier[20,27] name="console"
                    property: Identifier[28,31] name="log"
                  arguments: Literal[32,33] value=1 raw="1"
          property: Identifier[36,40] name="call"
  body[2]: ExpressionStatement[43,72]
    expression: LogicalExpression[43,71] operator="&&"
      left: Literal[43,44] value=1 raw="1"
      right: CallExpression[46,71]
        callee: MemberExpression[46,69]
          object: ObjectExpression[46,67]
            properties: Property[47,66] method kind="init"
              key: Identifier[47,48] name="f"
              value: FunctionExpression[48,66]
                body: BlockStatement[50,66]
                  body: ExpressionStatement[51,65]
                    expression: CallExpression[51,65]
                      callee: MemberExpression[51,62]
                        object: Identifier[51,58] name="console"
                        property: Identifier[59,62] name="log"
                      arguments: Literal[63,64] value=2 raw="2"
          property: Identifier[68,69] name="f"
  body[3]: ExpressionStatement[72,105]
    expression: AssignmentExpression[72,104] operator="="
      left: Identifier[72,73] name="x"
      right: LogicalExpression[74,104] operator="||"
        left: Literal[74,75] value=0 raw="0"
        right: CallExpression[77,104]
          callee: MemberExpression[77,102]
            object: FunctionExpression[77,97]
              body: BlockStatement[87,97]
                body: ReturnStatement[88,96]
                  argument: Literal[95,96] value=4 raw="4"
            property: Identifier[98,102] name="call"
  body[4]: ExpressionStatement[105,119]
    expression: CallExpression[105,119]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments: Identifier[117,118] name="x"
```

## prints {"mode":"beautify"}: code

```
var x;
0 ||
  function () {
    console.log(1);
  }.call();
1 &&
  {
    f() {
      console.log(2);
    },
  }.f();
x =
  0 ||
  function () {
    return 4;
  }.call();
console.log(x);
```

## prints {"mode":"minify"}: code

```
var x;0||function(){console.log(1)}.call();1&&{f(){console.log(2)}}.f();x=0||function(){return 4}.call();console.log(x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;(function(){console.log(1)}).call();console.log(2),x=function(){return 4}.call(),console.log(x);
```

## prints {"mode":"copy"}: code

```
var x;0||function(){console.log(1)}.call();1&&{f(){console.log(2)}}.f();x=0||function(){return 4}.call();console.log(x)
```
