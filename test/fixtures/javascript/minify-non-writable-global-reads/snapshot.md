## tokenizes: tokens

```
name[0,8] =[9,10] num[11,12] ;[12,13] name[14,21] .[21,22] name[22,25] ([25,26] name[26,34] )[34,35] ;[35,36] name[37,40] =[41,42] num[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] name[58,61] )[61,62] ;[62,63] name[64,73] =[74,75] num[76,77] ;[77,78] name[79,86] .[86,87] name[87,90] ([90,91] name[91,100] )[100,101] ;[101,102] function[103,111] name[112,121] ([121,122] name[122,130] )[130,131] {[132,133] name[135,143] =[144,145] num[146,147] ;[147,148] name[150,157] .[157,158] name[158,161] ([161,162] name[162,170] )[170,171] ;[171,172] }[173,174] name[175,184] ([184,185] num[185,186] )[186,187] ;[187,188] function[189,197] name[198,203] ([203,204] )[204,205] {[206,207] var[209,212] name[213,216] =[217,218] num[219,220] ;[220,221] name[223,226] =[227,228] num[229,230] ;[230,231] return[233,239] name[240,243] ;[243,244] }[245,246] name[247,254] .[254,255] name[255,258] ([258,259] name[259,264] ([264,265] )[265,266] )[266,267] ;[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,8] name="Infinity"
      right: Literal[11,12] value=0 raw="0"
  body[1]: ExpressionStatement[14,36]
    expression: CallExpression[14,35]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: Identifier[26,34] name="Infinity"
  body[2]: ExpressionStatement[37,45]
    expression: AssignmentExpression[37,44] operator="="
      left: Identifier[37,40] name="NaN"
      right: Literal[43,44] value=0 raw="0"
  body[3]: ExpressionStatement[46,63]
    expression: CallExpression[46,62]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: Identifier[58,61] name="NaN"
  body[4]: ExpressionStatement[64,78]
    expression: AssignmentExpression[64,77] operator="="
      left: Identifier[64,73] name="undefined"
      right: Literal[76,77] value=0 raw="0"
  body[5]: ExpressionStatement[79,102]
    expression: CallExpression[79,101]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: Identifier[91,100] name="undefined"
  body[6]: FunctionDeclaration[103,174]
    id: Identifier[112,121] name="parameter"
    params: Identifier[122,130] name="Infinity"
    body: BlockStatement[132,174]
      body[0]: ExpressionStatement[135,148]
        expression: AssignmentExpression[135,147] operator="="
          left: Identifier[135,143] name="Infinity"
          right: Literal[146,147] value=0 raw="0"
      body[1]: ExpressionStatement[150,172]
        expression: CallExpression[150,171]
          callee: MemberExpression[150,161]
            object: Identifier[150,157] name="console"
            property: Identifier[158,161] name="log"
          arguments: Identifier[162,170] name="Infinity"
  body[7]: ExpressionStatement[175,188]
    expression: CallExpression[175,187]
      callee: Identifier[175,184] name="parameter"
      arguments: Literal[185,186] value=1 raw="1"
  body[8]: FunctionDeclaration[189,246]
    id: Identifier[198,203] name="local"
    body: BlockStatement[206,246]
      body[0]: VariableDeclaration[209,221] kind="var"
        declarations: VariableDeclarator[213,220]
          id: Identifier[213,216] name="NaN"
          init: Literal[219,220] value=1 raw="1"
      body[1]: ExpressionStatement[223,231]
        expression: AssignmentExpression[223,230] operator="="
          left: Identifier[223,226] name="NaN"
          right: Literal[229,230] value=0 raw="0"
      body[2]: ReturnStatement[233,244]
        argument: Identifier[240,243] name="NaN"
  body[9]: ExpressionStatement[247,268]
    expression: CallExpression[247,267]
      callee: MemberExpression[247,258]
        object: Identifier[247,254] name="console"
        property: Identifier[255,258] name="log"
      arguments: CallExpression[259,266]
        callee: Identifier[259,264] name="local"
```

## prints {"mode":"beautify"}: code

```
Infinity = 0;
console.log(Infinity);
NaN = 0;
console.log(NaN);
undefined = 0;
console.log(undefined);
function parameter(Infinity) {
  Infinity = 0;
  console.log(Infinity);
}
parameter(1);
function local() {
  var NaN = 1;
  NaN = 0;
  return NaN;
}
console.log(local());
```

## prints {"mode":"minify"}: code

```
Infinity=0;console.log(Infinity);NaN=0;console.log(NaN);undefined=0;console.log(undefined);function parameter(Infinity){Infinity=0;console.log(Infinity)}parameter(1);function local(){var NaN=1;NaN=0;return NaN}console.log(local());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Infinity=0;console.log(Infinity);NaN=0;console.log(NaN);undefined=0;console.log(undefined);function parameter(Infinity){console.log(0)}function local(){return 0}parameter(1);console.log(local());
```

## prints {"mode":"copy"}: code

```
Infinity = 0;
console.log(Infinity);
NaN = 0;
console.log(NaN);
undefined = 0;
console.log(undefined);
function parameter(Infinity) {
	Infinity = 0;
	console.log(Infinity);
}
parameter(1);
function local() {
	var NaN = 1;
	NaN = 0;
	return NaN;
}
console.log(local());

```
