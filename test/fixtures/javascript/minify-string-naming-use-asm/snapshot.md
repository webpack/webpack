## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,24] )[24,25] {[26,27] const[29,34] name[35,44] =[45,46] string[47,57|48,56]="function" ==/!=/===/!==[58,60] typeof[61,67] name[68,74] ;[74,75] if[77,79] ([80,81] name[81,85] ==/!=/===/!==[86,88] string[89,98|90,97]="use asm" )[98,99] return[100,106] name[107,116] ?[117,118] name[119,125] ([125,126] name[126,131] )[131,132] .[132,133] name[133,141] ([141,142] )[142,143] :[144,145] this[146,150] ;[150,151] name[153,157] .[157,158] name[158,164] ;[164,165] return[167,173] name[174,179] ==/!=/===/!==[180,182] null[183,187] ?[188,189] name[190,195] :[196,197] ([198,199] name[199,203] .[203,204] name[204,208] ([208,209] )[209,210] ,[210,211] name[212,219] ([219,220] name[220,224] )[224,225] ||[226,228] false[229,234] )[234,235] ;[235,236] }[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,254] ([254,255] string[255,264|256,263]="use asm" ,[264,265] num[266,267] )[267,268] ,[268,269] name[270,273] ([273,274] string[274,277|275,276]="b" )[277,278] ,[278,279] name[280,283] ([283,284] string[284,287|285,286]="c" ,[287,288] num[289,290] )[290,291] )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body[0]: FunctionDeclaration[0,238]
    id: Identifier[9,12] name="has"
    params[0]: Identifier[13,17] name="name"
    params[1]: Identifier[19,24] name="value"
    body: BlockStatement[26,238]
      body[0]: VariableDeclaration[29,75] kind="const"
        declarations: VariableDeclarator[35,74]
          id: Identifier[35,44] name="supported"
          init: BinaryExpression[47,74] operator="=="
            left: Literal[47,57] value="function" raw="\"function\""
            right: UnaryExpression[61,74] prefix operator="typeof"
              argument: Identifier[68,74] name="Object"
      body[1]: IfStatement[77,151]
        test: BinaryExpression[81,98] operator="=="
          left: Identifier[81,85] name="name"
          right: Literal[89,98] value="use asm" raw="\"use asm\""
        consequent: ReturnStatement[100,151]
          argument: ConditionalExpression[107,150]
            test: Identifier[107,116] name="supported"
            consequent: CallExpression[119,143]
              callee: MemberExpression[119,141]
                object: CallExpression[119,132]
                  callee: Identifier[119,125] name="Object"
                  arguments: Identifier[126,131] name="value"
                property: Identifier[133,141] name="toString"
            alternate: ThisExpression[146,150]
      body[2]: ExpressionStatement[153,165]
        expression: MemberExpression[153,164]
          object: Identifier[153,157] name="name"
          property: Identifier[158,164] name="length"
      body[3]: ReturnStatement[167,236]
        argument: ConditionalExpression[174,235]
          test: BinaryExpression[174,187] operator="!="
            left: Identifier[174,179] name="value"
            right: Literal[183,187] raw="null"
          consequent: Identifier[190,195] name="value"
          alternate: SequenceExpression[199,234]
            expressions[0]: CallExpression[199,210]
              callee: MemberExpression[199,208]
                object: Identifier[199,203] name="name"
                property: Identifier[204,208] name="trim"
            expressions[1]: LogicalExpression[212,234] operator="||"
              left: CallExpression[212,225]
                callee: Identifier[212,219] name="Boolean"
                arguments: Identifier[220,224] name="name"
              right: Literal[229,234] value=false raw="false"
  body[1]: ExpressionStatement[239,293]
    expression: CallExpression[239,292]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments[0]: CallExpression[251,268]
        callee: Identifier[251,254] name="has"
        arguments[0]: Literal[255,264] value="use asm" raw="\"use asm\""
        arguments[1]: Literal[266,267] value=1 raw="1"
      arguments[1]: CallExpression[270,278]
        callee: Identifier[270,273] name="has"
        arguments: Literal[274,277] value="b" raw="\"b\""
      arguments[2]: CallExpression[280,291]
        callee: Identifier[280,283] name="has"
        arguments[0]: Literal[284,287] value="c" raw="\"c\""
        arguments[1]: Literal[289,290] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function has(name, value) {
  const supported = "function" == typeof Object;
  if (name == "use asm") return supported ? Object(value).toString() : this;
  name.length;
  return value != null ? value : (name.trim(), Boolean(name) || false);
}
console.log(has("use asm", 1), has("b"), has("c", 2));
```

## prints {"mode":"minify"}: code

```
function has(name,value){const supported="function"==typeof Object;if(name=="use asm")return supported?Object(value).toString():this;name.length;return value!=null?value:(name.trim(),Boolean(name)||false)}console.log(has("use asm",1),has("b"),has("c",2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function has(name,value){let supported="function"==typeof Object;return name=="use asm"?supported?Object(value).toString():this:(name.length,value!=null?value:(name.trim(),Boolean(name)||!1))}console.log(has("use asm",1),has("b"),has("c",2));
```

## prints {"mode":"copy"}: code

```
function has(name, value) {
	const supported = "function" == typeof Object;
	if (name == "use asm") return supported ? Object(value).toString() : this;
	name.length;
	return value != null ? value : (name.trim(), Boolean(name) || false);
}
console.log(has("use asm", 1), has("b"), has("c", 2));

```
