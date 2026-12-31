## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,20] =[21,22] false[23,28] ,[28,29] name[30,34] =[35,36] false[37,42] ,[42,43] name[44,49] =[50,51] false[52,57] ;[57,58] function[59,67] name[68,71] ([71,72] )[72,73] {[74,75] name[77,84] .[84,85] name[85,88] ([88,89] string[89,97|90,96]="called" )[97,98] ;[98,99] return[101,107] true[108,112] ;[112,113] }[114,115] if[116,118] ([119,120] !/~[120,121] ([121,122] name[122,127] instanceof[128,138] name[139,144] )[144,145] ||[146,148] name[149,153] )[153,154] {[155,156] name[158,163] =[164,165] null[166,170] ;[170,171] }[172,173] else[174,178] if[179,181] ([182,183] name[183,187] ||[188,190] !/~[191,192] ([192,193] name[193,198] &&[199,201] name[202,207] )[207,208] )[208,209] {[210,211] if[213,215] ([216,217] name[217,220] ([220,221] )[221,222] )[222,223] name[224,229] =[230,231] null[232,236] ;[236,237] }[238,239] name[240,247] .[247,248] name[248,251] ([251,252] name[252,257] )[257,258] ;[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: VariableDeclaration[0,58] kind="var"
    declarations[0]: VariableDeclarator[4,14]
      id: Identifier[4,9] name="value"
      init: ArrayExpression[12,14]
    declarations[1]: VariableDeclarator[16,28]
      id: Identifier[16,20] name="skip"
      init: Literal[23,28] value=false raw="false"
    declarations[2]: VariableDeclarator[30,42]
      id: Identifier[30,34] name="left"
      init: Literal[37,42] value=false raw="false"
    declarations[3]: VariableDeclarator[44,57]
      id: Identifier[44,49] name="right"
      init: Literal[52,57] value=false raw="false"
  body[1]: FunctionDeclaration[59,115]
    id: Identifier[68,71] name="run"
    body: BlockStatement[74,115]
      body[0]: ExpressionStatement[77,99]
        expression: CallExpression[77,98]
          callee: MemberExpression[77,88]
            object: Identifier[77,84] name="console"
            property: Identifier[85,88] name="log"
          arguments: Literal[89,97] value="called" raw="\"called\""
      body[1]: ReturnStatement[101,113]
        argument: Literal[108,112] value=true raw="true"
  body[2]: IfStatement[116,239]
    test: LogicalExpression[120,153] operator="||"
      left: UnaryExpression[120,145] prefix operator="!"
        argument: BinaryExpression[122,144] operator="instanceof"
          left: Identifier[122,127] name="value"
          right: Identifier[139,144] name="Array"
      right: Identifier[149,153] name="skip"
    consequent: BlockStatement[155,173]
      body: ExpressionStatement[158,171]
        expression: AssignmentExpression[158,170] operator="="
          left: Identifier[158,163] name="value"
          right: Literal[166,170] raw="null"
    alternate: IfStatement[179,239]
      test: LogicalExpression[183,208] operator="||"
        left: Identifier[183,187] name="left"
        right: UnaryExpression[191,208] prefix operator="!"
          argument: LogicalExpression[193,207] operator="&&"
            left: Identifier[193,198] name="value"
            right: Identifier[202,207] name="right"
      consequent: BlockStatement[210,239]
        body: IfStatement[213,237]
          test: CallExpression[217,222]
            callee: Identifier[217,220] name="run"
          consequent: ExpressionStatement[224,237]
            expression: AssignmentExpression[224,236] operator="="
              left: Identifier[224,229] name="value"
              right: Literal[232,236] raw="null"
  body[3]: ExpressionStatement[240,259]
    expression: CallExpression[240,258]
      callee: MemberExpression[240,251]
        object: Identifier[240,247] name="console"
        property: Identifier[248,251] name="log"
      arguments: Identifier[252,257] name="value"
```

## prints {"mode":"beautify"}: code

```
var value = [], skip = false, left = false, right = false;
function run() {
  console.log("called");
  return true;
}
if (!(value instanceof Array) || skip) {
  value = null;
} else if (left || !(value && right)) {
  if (run()) value = null;
}
console.log(value);
```

## prints {"mode":"minify"}: code

```
var value=[],skip=false,left=false,right=false;function run(){console.log("called");return true}if(!(value instanceof Array)||skip){value=null}else if(left||!(value&&right)){if(run())value=null}console.log(value);
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
var value=[],skip=!1,left=!1,right=!1;function run(){return console.log("called"),!0}(!(value instanceof Array)||skip||(left||!(value&&right))&&run())&&(value=null),console.log(value);
```

## prints {"mode":"copy"}: code

```
var value = [], skip = false, left = false, right = false;
function run() {
	console.log("called");
	return true;
}
if (!(value instanceof Array) || skip) {
	value = null;
} else if (left || !(value && right)) {
	if (run()) value = null;
}
console.log(value);

```
