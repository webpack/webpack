## tokenizes: tokens

```
name[0,10] .[10,11] name[11,20] =[21,22] function[23,31] ([32,33] )[33,34] {[35,36] }[36,37] ;[37,38] if[40,42] ([43,44] name[44,53] ([53,54] )[54,55] )[55,56] name[57,64] .[64,65] name[65,68] ([68,69] string[69,81|70,80]="unexpected" )[81,82] ;[82,83] name[84,91] .[91,92] name[92,95] ([95,96] typeof[96,102] name[103,112] )[112,113] ;[113,114] name[116,126] .[126,127] name[127,132] =[133,134] function[135,143] ([144,145] name[145,154] )[154,155] {[156,157] if[159,161] ([162,163] name[163,172] ([172,173] )[173,174] )[174,175] name[176,183] .[183,184] name[184,187] ([187,188] string[188,195|189,194]="local" )[195,196] ;[196,197] }[198,199] ;[199,200] name[201,211] .[211,212] name[212,217] ([217,218] ([218,219] )[219,220] =>[221,223] true[224,228] )[228,229] ;[229,230] name[232,241] ([241,242] name[242,249] .[249,250] name[250,253] ([253,254] string[254,264|255,263]="argument" )[264,265] )[265,266] ;[266,267] end=268
```

## parses: tree

```
Program[0,268] sourceType="module"
  body[0]: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,37] operator="="
      left: MemberExpression[0,20]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,20] name="isDevMode"
      right: FunctionExpression[23,37]
        body: BlockStatement[35,37]
  body[1]: IfStatement[40,83]
    test: CallExpression[44,55]
      callee: Identifier[44,53] name="isDevMode"
    consequent: ExpressionStatement[57,83]
      expression: CallExpression[57,82]
        callee: MemberExpression[57,68]
          object: Identifier[57,64] name="console"
          property: Identifier[65,68] name="log"
        arguments: Literal[69,81] value="unexpected" raw="\"unexpected\""
  body[2]: ExpressionStatement[84,114]
    expression: CallExpression[84,113]
      callee: MemberExpression[84,95]
        object: Identifier[84,91] name="console"
        property: Identifier[92,95] name="log"
      arguments: UnaryExpression[96,112] prefix operator="typeof"
        argument: Identifier[103,112] name="isDevMode"
  body[3]: ExpressionStatement[116,200]
    expression: AssignmentExpression[116,199] operator="="
      left: MemberExpression[116,132]
        object: Identifier[116,126] name="globalThis"
        property: Identifier[127,132] name="check"
      right: FunctionExpression[135,199]
        params: Identifier[145,154] name="isDevMode"
        body: BlockStatement[156,199]
          body: IfStatement[159,197]
            test: CallExpression[163,174]
              callee: Identifier[163,172] name="isDevMode"
            consequent: ExpressionStatement[176,197]
              expression: CallExpression[176,196]
                callee: MemberExpression[176,187]
                  object: Identifier[176,183] name="console"
                  property: Identifier[184,187] name="log"
                arguments: Literal[188,195] value="local" raw="\"local\""
  body[4]: ExpressionStatement[201,230]
    expression: CallExpression[201,229]
      callee: MemberExpression[201,217]
        object: Identifier[201,211] name="globalThis"
        property: Identifier[212,217] name="check"
      arguments: ArrowFunctionExpression[218,228] expression
        body: Literal[224,228] value=true raw="true"
  body[5]: ExpressionStatement[232,267]
    expression: CallExpression[232,266]
      callee: Identifier[232,241] name="isDevMode"
      arguments: CallExpression[242,265]
        callee: MemberExpression[242,253]
          object: Identifier[242,249] name="console"
          property: Identifier[250,253] name="log"
        arguments: Literal[254,264] value="argument" raw="\"argument\""
```

## prints {"mode":"beautify"}: code

```
globalThis.isDevMode = function() {};
if (isDevMode()) console.log("unexpected");
console.log(typeof isDevMode);
globalThis.check =
  function(isDevMode) {
    if (isDevMode()) console.log("local");
  };
globalThis.check(() => true);
isDevMode(console.log("argument"));
```

## prints {"mode":"minify"}: code

```
globalThis.isDevMode=function(){};if(isDevMode())console.log("unexpected");console.log(typeof isDevMode);globalThis.check=function(isDevMode){if(isDevMode())console.log("local")};globalThis.check(()=>true);isDevMode(console.log("argument"));
```

## prints {"mode":"minify","compress":{"global_defs":{"@isDevMode":"function(){}"}},"mangle":false}: code

```
globalThis.isDevMode=function(){},console.log(typeof(function(){})),globalThis.check=function(isDevMode){isDevMode()&&console.log("local")},globalThis.check(()=>!0),(function(){})(console.log("argument"));
```

## prints {"mode":"copy"}: code

```
globalThis.isDevMode = function () {};

if (isDevMode()) console.log("unexpected");
console.log(typeof isDevMode);

globalThis.check = function (isDevMode) {
	if (isDevMode()) console.log("local");
};
globalThis.check(() => true);

isDevMode(console.log("argument"));

```
