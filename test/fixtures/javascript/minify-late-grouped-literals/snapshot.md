## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] var[21,24] name[25,30] =[31,32] num[33,34] ,[34,35] name[36,42] =[43,44] num[45,46] ,[46,47] name[48,53] ;[53,54] name[56,63] .[63,64] name[64,67] ([67,68] name[68,73] ,[73,74] name[75,81] ,[81,82] typeof[83,89] name[90,95] )[95,96] ;[96,97] }[98,99] function[100,108] name[109,116] ([116,117] name[117,122] )[122,123] {[124,125] var[127,130] name[131,132] =[133,134] num[135,136] ,[136,137] name[138,139] =[140,141] num[142,143] ;[143,144] if[146,148] ([149,150] name[150,155] )[155,156] name[157,158] ++/--[158,160] ;[160,161] name[163,170] .[170,171] name[171,174] ([174,175] name[175,176] ,[176,177] name[178,179] )[179,180] ;[180,181] }[182,183] name[184,190] ([190,191] )[191,192] ;[192,193] name[194,201] ([201,202] true[202,206] )[206,207] ;[207,208] name[209,216] ([216,217] false[217,222] )[222,223] ;[223,224] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,15] name="report"
    body: BlockStatement[18,99]
      body[0]: VariableDeclaration[21,54] kind="var"
        declarations[0]: VariableDeclarator[25,34]
          id: Identifier[25,30] name="first"
          init: Literal[33,34] value=1 raw="1"
        declarations[1]: VariableDeclarator[36,46]
          id: Identifier[36,42] name="second"
          init: Literal[45,46] value=2 raw="2"
        declarations[2]: VariableDeclarator[48,53]
          id: Identifier[48,53] name="third"
      body[1]: ExpressionStatement[56,97]
        expression: CallExpression[56,96]
          callee: MemberExpression[56,67]
            object: Identifier[56,63] name="console"
            property: Identifier[64,67] name="log"
          arguments[0]: Identifier[68,73] name="first"
          arguments[1]: Identifier[75,81] name="second"
          arguments[2]: UnaryExpression[83,95] prefix operator="typeof"
            argument: Identifier[90,95] name="third"
  body[1]: FunctionDeclaration[100,183]
    id: Identifier[109,116] name="changed"
    params: Identifier[117,122] name="input"
    body: BlockStatement[124,183]
      body[0]: VariableDeclaration[127,144] kind="var"
        declarations[0]: VariableDeclarator[131,136]
          id: Identifier[131,132] name="a"
          init: Literal[135,136] value=3 raw="3"
        declarations[1]: VariableDeclarator[138,143]
          id: Identifier[138,139] name="b"
          init: Literal[142,143] value=4 raw="4"
      body[1]: IfStatement[146,161]
        test: Identifier[150,155] name="input"
        consequent: ExpressionStatement[157,161]
          expression: UpdateExpression[157,160] operator="++"
            argument: Identifier[157,158] name="a"
      body[2]: ExpressionStatement[163,181]
        expression: CallExpression[163,180]
          callee: MemberExpression[163,174]
            object: Identifier[163,170] name="console"
            property: Identifier[171,174] name="log"
          arguments[0]: Identifier[175,176] name="a"
          arguments[1]: Identifier[178,179] name="b"
  body[2]: ExpressionStatement[184,193]
    expression: CallExpression[184,192]
      callee: Identifier[184,190] name="report"
  body[3]: ExpressionStatement[194,208]
    expression: CallExpression[194,207]
      callee: Identifier[194,201] name="changed"
      arguments: Literal[202,206] value=true raw="true"
  body[4]: ExpressionStatement[209,224]
    expression: CallExpression[209,223]
      callee: Identifier[209,216] name="changed"
      arguments: Literal[217,222] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function report() {
  var first = 1, second = 2, third;
  console.log(first, second, typeof third);
}
function changed(input) {
  var a = 3, b = 4;
  if (input) a++;
  console.log(a, b);
}
report();
changed(true);
changed(false);
```

## prints {"mode":"minify"}: code

```
function report(){var first=1,second=2,third;console.log(first,second,typeof third)}function changed(input){var a=3,b=4;if(input)a++;console.log(a,b)}report();changed(true);changed(false);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function report(){console.log(1,2,"undefined")}function changed(n){var o=3;n&&o++,console.log(o,4)}report(),changed(!0),changed(!1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function report(){console.log(1,2,"undefined")}function changed(input){var a=3;input&&a++,console.log(a,4)}report(),changed(!0),changed(!1);
```

## prints {"mode":"copy"}: code

```
function report() {
	var first = 1, second = 2, third;
	console.log(first, second, typeof third);
}
function changed(input) {
	var a = 3, b = 4;
	if (input) a++;
	console.log(a, b);
}
report();
changed(true);
changed(false);

```
