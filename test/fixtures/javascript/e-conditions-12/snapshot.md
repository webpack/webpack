## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] name[23,24] =[25,26] name[27,28] ==/!=/===/!==[29,31] null[32,36] ?[37,38] name[39,40] :[41,42] name[43,44] ??[45,47] name[48,49] ;[49,50] name[52,53] =[54,55] name[56,57] ==/!=/===/!==[58,60] null[61,65] ?[66,67] name[68,69] :[70,71] name[72,73] ??[74,76] name[77,78] .[78,79] name[79,80] ;[80,81] name[83,84] =[85,86] name[87,88] ==/!=/===/!==[89,91] null[92,96] ?[97,98] name[99,100] :[101,102] name[103,104] ([104,105] )[105,106] ??[107,109] name[110,111] ;[111,112] }[113,114] function[115,123] name[124,125] ([125,126] name[126,127] ,[127,128] name[129,130] ,[130,131] name[132,133] )[133,134] {[135,136] return[138,144] name[145,146] ==/!=/===/!==[147,149] null[150,154] ?[155,156] name[157,158] :[159,160] name[161,162] ==/!=/===/!==[163,165] null[166,170] ?[171,172] name[173,174] :[175,176] name[177,178] ;[178,179] }[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body[0]: FunctionDeclaration[0,114]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    body: BlockStatement[20,114]
      body[0]: ExpressionStatement[23,50]
        expression: AssignmentExpression[23,49] operator="="
          left: Identifier[23,24] name="x"
          right: ConditionalExpression[27,49]
            test: BinaryExpression[27,36] operator="!="
              left: Identifier[27,28] name="a"
              right: Literal[32,36] raw="null"
            consequent: Identifier[39,40] name="a"
            alternate: LogicalExpression[43,49] operator="??"
              left: Identifier[43,44] name="b"
              right: Identifier[48,49] name="c"
      body[1]: ExpressionStatement[52,81]
        expression: AssignmentExpression[52,80] operator="="
          left: Identifier[52,53] name="x"
          right: ConditionalExpression[56,80]
            test: BinaryExpression[56,65] operator="!="
              left: Identifier[56,57] name="a"
              right: Literal[61,65] raw="null"
            consequent: Identifier[68,69] name="a"
            alternate: LogicalExpression[72,80] operator="??"
              left: Identifier[72,73] name="b"
              right: MemberExpression[77,80]
                object: Identifier[77,78] name="c"
                property: Identifier[79,80] name="d"
      body[2]: ExpressionStatement[83,112]
        expression: AssignmentExpression[83,111] operator="="
          left: Identifier[83,84] name="x"
          right: ConditionalExpression[87,111]
            test: BinaryExpression[87,96] operator="!="
              left: Identifier[87,88] name="a"
              right: Literal[92,96] raw="null"
            consequent: Identifier[99,100] name="a"
            alternate: LogicalExpression[103,111] operator="??"
              left: CallExpression[103,106]
                callee: Identifier[103,104] name="b"
              right: Identifier[110,111] name="c"
  body[1]: FunctionDeclaration[115,181]
    id: Identifier[124,125] name="g"
    params[0]: Identifier[126,127] name="a"
    params[1]: Identifier[129,130] name="b"
    params[2]: Identifier[132,133] name="c"
    body: BlockStatement[135,181]
      body: ReturnStatement[138,179]
        argument: ConditionalExpression[145,178]
          test: BinaryExpression[145,154] operator="!="
            left: Identifier[145,146] name="a"
            right: Literal[150,154] raw="null"
          consequent: Identifier[157,158] name="a"
          alternate: ConditionalExpression[161,178]
            test: BinaryExpression[161,170] operator="!="
              left: Identifier[161,162] name="b"
              right: Literal[166,170] raw="null"
            consequent: Identifier[173,174] name="b"
            alternate: Identifier[177,178] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c) {
  x = a != null ? a : b ?? c;
  x = a != null ? a : b ?? c.d;
  x = a != null ? a : b() ?? c;
}
function g(a, b, c) {
  return a != null ? a : b != null ? b : c;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b,c){x=a!=null?a:b??c;x=a!=null?a:b??c.d;x=a!=null?a:b()??c}function g(a,b,c){return a!=null?a:b!=null?b:c}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function f(a,b,c){x=a??b??c,x=a??b??c.d,x=a!=null?a:b()??c}function g(a,b,c){return a??b??c}
```

## prints {"mode":"copy"}: code

```
function f(a, b, c) {
	x = a != null ? a : b ?? c;
	x = a != null ? a : b ?? c.d;
	x = a != null ? a : b() ?? c;
}
function g(a, b, c) {
	return a != null ? a : b != null ? b : c;
}

```
