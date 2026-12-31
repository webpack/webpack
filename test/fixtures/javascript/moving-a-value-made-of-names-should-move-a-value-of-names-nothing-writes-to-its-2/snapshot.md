## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] var[26,29] name[30,31] =[31,32] [[32,33] name[33,34] ][34,35] ;[35,36] name[36,37] ([37,38] )[38,39] ;[39,40] return[40,46] name[47,48] }[48,49] var[49,52] name[53,54] =[54,55] name[55,56] ([56,57] )[57,58] ;[58,59] return[59,65] [[65,66] name[66,67] ([67,68] )[68,69] ,[69,70] name[70,71] ([71,72] )[72,73] ][73,74] }[74,75] function[75,83] name[84,85] ([85,86] )[86,87] {[87,88] return[88,94] {[94,95] }[95,96] }[96,97] name[97,104] .[104,105] name[105,108] ([108,109] name[109,113] .[113,114] name[114,123] ([123,124] name[124,125] ([125,126] )[126,127] )[127,128] )[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: FunctionDeclaration[0,75]
    id: Identifier[9,10] name="o"
    body: BlockStatement[12,75]
      body[0]: FunctionDeclaration[13,49]
        id: Identifier[22,23] name="i"
        body: BlockStatement[25,49]
          body[0]: VariableDeclaration[26,36] kind="var"
            declarations: VariableDeclarator[30,35]
              id: Identifier[30,31] name="n"
              init: ArrayExpression[32,35]
                elements: Identifier[33,34] name="r"
          body[1]: ExpressionStatement[36,40]
            expression: CallExpression[36,39]
              callee: Identifier[36,37] name="g"
          body[2]: ReturnStatement[40,48]
            argument: Identifier[47,48] name="n"
      body[1]: VariableDeclaration[49,59] kind="var"
        declarations: VariableDeclarator[53,58]
          id: Identifier[53,54] name="r"
          init: CallExpression[55,58]
            callee: Identifier[55,56] name="g"
      body[2]: ReturnStatement[59,74]
        argument: ArrayExpression[65,74]
          elements[0]: CallExpression[66,69]
            callee: Identifier[66,67] name="i"
          elements[1]: CallExpression[70,73]
            callee: Identifier[70,71] name="i"
  body[1]: FunctionDeclaration[75,97]
    id: Identifier[84,85] name="g"
    body: BlockStatement[87,97]
      body: ReturnStatement[88,96]
        argument: ObjectExpression[94,96]
  body[2]: ExpressionStatement[97,129]
    expression: CallExpression[97,129]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: CallExpression[109,128]
        callee: MemberExpression[109,123]
          object: Identifier[109,113] name="JSON"
          property: Identifier[114,123] name="stringify"
        arguments: CallExpression[124,127]
          callee: Identifier[124,125] name="o"
```

## prints {"mode":"beautify"}: code

```
function o() {
  function i() {
    var n = [r];
    g();
    return n;
  }
  var r = g();
  return [i(), i()];
}
function g() {
  return {};
}
console.log(JSON.stringify(o()));
```

## prints {"mode":"minify"}: code

```
function o(){function i(){var n=[r];g();return n}var r=g();return[i(),i()]}function g(){return{}}console.log(JSON.stringify(o()));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function o(){function i(){return g(),[r]}var r=g();return[i(),i()]}function g(){return{}}console.log(JSON.stringify(o()));
```

## prints {"mode":"copy"}: code

```
function o(){function i(){var n=[r];g();return n}var r=g();return[i(),i()]}function g(){return{}}console.log(JSON.stringify(o()))
```
