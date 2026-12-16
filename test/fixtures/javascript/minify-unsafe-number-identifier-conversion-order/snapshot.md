## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] [[10,11] ][11,12] ,[12,13] name[13,14] =[14,15] {[15,16] name[16,23] ([23,24] )[24,25] {[25,26] name[26,31] .[31,32] name[32,36] ([36,37] string[37,46|38,45]="convert" )[46,47] ;[47,48] return[48,54] num[55,56] }[56,57] }[57,58] ;[58,59] function[59,67] name[68,72] ([72,73] )[73,74] {[74,75] name[75,80] .[80,81] name[81,85] ([85,86] string[86,92|87,91]="side" )[92,93] ;[93,94] return[94,100] num[101,102] }[102,103] name[103,110] .[110,111] name[111,114] ([114,115] name[115,121] ([121,122] name[122,123] )[123,124] ,[124,125] name[125,131] ([131,132] name[132,133] ,[133,134] name[134,138] ([138,139] )[139,140] )[140,141] ,[141,142] name[142,147] .[147,148] name[148,152] ([152,153] string[153,156|154,155]="," )[156,157] )[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: VariableDeclaration[0,59] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,9] name="steps"
      init: ArrayExpression[10,12]
    declarations[1]: VariableDeclarator[13,58]
      id: Identifier[13,14] name="x"
      init: ObjectExpression[15,58]
        properties: Property[16,57] method kind="init"
          key: Identifier[16,23] name="valueOf"
          value: FunctionExpression[23,57]
            body: BlockStatement[25,57]
              body[0]: ExpressionStatement[26,48]
                expression: CallExpression[26,47]
                  callee: MemberExpression[26,36]
                    object: Identifier[26,31] name="steps"
                    property: Identifier[32,36] name="push"
                  arguments: Literal[37,46] value="convert" raw="'convert'"
              body[1]: ReturnStatement[48,56]
                argument: Literal[55,56] value=2 raw="2"
  body[1]: FunctionDeclaration[59,103]
    id: Identifier[68,72] name="side"
    body: BlockStatement[74,103]
      body[0]: ExpressionStatement[75,94]
        expression: CallExpression[75,93]
          callee: MemberExpression[75,85]
            object: Identifier[75,80] name="steps"
            property: Identifier[81,85] name="push"
          arguments: Literal[86,92] value="side" raw="'side'"
      body[1]: ReturnStatement[94,102]
        argument: Literal[101,102] value=3 raw="3"
  body[2]: ExpressionStatement[103,158]
    expression: CallExpression[103,158]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments[0]: CallExpression[115,124]
        callee: Identifier[115,121] name="Number"
        arguments: Identifier[122,123] name="x"
      arguments[1]: CallExpression[125,141]
        callee: Identifier[125,131] name="Number"
        arguments[0]: Identifier[132,133] name="x"
        arguments[1]: CallExpression[134,140]
          callee: Identifier[134,138] name="side"
      arguments[2]: CallExpression[142,157]
        callee: MemberExpression[142,152]
          object: Identifier[142,147] name="steps"
          property: Identifier[148,152] name="join"
        arguments: Literal[153,156] value="," raw="','"
```

## prints {"mode":"beautify"}: code

```
var steps = [],
x =
  {
    valueOf() {
      steps.push("convert");
      return 2;
    }
  };
function side() {
  steps.push("side");
  return 3;
}
console.log(Number(x), Number(x, side()), steps.join(","));
```

## prints {"mode":"minify"}: code

```
var steps=[],x={valueOf(){steps.push("convert");return 2}};function side(){steps.push("side");return 3}console.log(Number(x),Number(x,side()),steps.join(","));
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
var steps=[],x={valueOf:()=>(steps.push(`convert`),2)};function side(){steps.push(`side`);return 3}console.log(+x,Number(x,side()),steps.join(`,`));
```

## prints {"mode":"copy"}: code

```
var steps=[],x={valueOf(){steps.push('convert');return 2}};function side(){steps.push('side');return 3}console.log(Number(x),Number(x,side()),steps.join(','))

```
