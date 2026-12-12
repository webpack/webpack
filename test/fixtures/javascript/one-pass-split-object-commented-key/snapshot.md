## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,27] .[27,28] name[28,31] ([31,32] name[32,38] ([38,39] name[39,40] )[40,41] )[41,42] }[42,43] function[44,52] name[53,56] ([56,57] )[57,58] {[58,59] const[59,64] name[65,66] =[66,67] {[67,68] name[68,69] :[69,70] num[70,71] ,[71,72] name[72,73] :[73,74] regexp[74,77|75,76]=/x/ }[77,78] ;[78,79] name[79,86] ([86,87] name[87,88] [[88,89] comment[89,112|91,110|89,91]/* string[113,116|114,115]="r" ][116,117] )[117,118] ;[118,119] return[119,125] name[126,127] .[127,128] name[128,129] }[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,146] ([146,147] )[147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,16] name="observe"
    params: Identifier[17,18] name="x"
    body: BlockStatement[19,43]
      body: ExpressionStatement[20,42]
        expression: CallExpression[20,42]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments: CallExpression[32,41]
            callee: Identifier[32,38] name="String"
            arguments: Identifier[39,40] name="x"
  body[1]: FunctionDeclaration[44,130]
    id: Identifier[53,56] name="run"
    body: BlockStatement[58,130]
      body[0]: VariableDeclaration[59,79] kind="const"
        declarations: VariableDeclarator[65,78]
          id: Identifier[65,66] name="o"
          init: ObjectExpression[67,78]
            properties[0]: Property[68,71] kind="init"
              key: Identifier[68,69] name="n"
              value: Literal[70,71] value=7 raw="7"
            properties[1]: Property[72,77] kind="init"
              key: Identifier[72,73] name="r"
              value: Literal[74,77] raw="/x/"
      body[1]: ExpressionStatement[79,119]
        expression: CallExpression[79,118]
          callee: Identifier[79,86] name="observe"
          arguments: MemberExpression[87,117] computed
            object: Identifier[87,88] name="o"
            property: Literal[113,116] value="r" raw="\"r\""
      body[2]: ReturnStatement[119,129]
        argument: MemberExpression[126,129]
          object: Identifier[126,127] name="o"
          property: Identifier[128,129] name="n"
  body[2]: ExpressionStatement[131,150]
    expression: CallExpression[131,149]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: CallExpression[143,148]
        callee: Identifier[143,146] name="run"
```

## prints {"mode":"beautify"}: code

```
function observe(x) {
  console.log(String(x));
}
function run() {
  const o = { n: 7, r: /x/ };
  observe(o["r"]);
  return o.n;
}
console.log(run());
```

## prints {"mode":"minify"}: code

```
function observe(x){console.log(String(x))}function run(){const o={n:7,r:/x/};observe(o["r"]);return o.n}console.log(run());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){let o={n:7,r:/x/};return function(x){console.log(String(x))}(o[/*! @license example */"r"]),7}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function observe(x){console.log(String(x))}function run(){let o={n:7,r:/x/};return observe(o[/*! @license example */"r"]),7}console.log(run());
```

## prints {"mode":"copy"}: code

```
function observe(x){console.log(String(x))}
function run(){const o={n:7,r:/x/};observe(o[/*! @license example */ "r"]);return o.n}
console.log(run());

```
