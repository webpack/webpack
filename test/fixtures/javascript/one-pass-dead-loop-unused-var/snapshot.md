## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] string[34,41|35,40]="start" ,[41,42] name[43,47] )[47,48] ;[48,49] for[51,54] ([55,56] var[56,59] name[60,66] ,[66,67] name[68,73] ;[73,74] num[75,76] ;[76,77] )[78,79] name[80,87] .[87,88] name[88,91] ([91,92] string[92,99|93,98]="never" )[99,100] ;[100,101] return[103,109] name[110,114] ;[114,115] }[116,117] name[118,125] .[125,126] name[126,129] ([129,130] name[130,133] ([133,134] num[134,135] )[135,136] ,[136,137] name[138,141] ([141,142] num[142,143] )[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: FunctionDeclaration[0,117]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="flag"
    body: BlockStatement[19,117]
      body[0]: ExpressionStatement[22,49]
        expression: CallExpression[22,48]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments[0]: Literal[34,41] value="start" raw="\"start\""
          arguments[1]: Identifier[43,47] name="flag"
      body[1]: ForStatement[51,101]
        init: VariableDeclaration[56,73] kind="var"
          declarations[0]: VariableDeclarator[60,66]
            id: Identifier[60,66] name="unused"
          declarations[1]: VariableDeclarator[68,73]
            id: Identifier[68,73] name="other"
        test: Literal[75,76] value=0 raw="0"
        body: ExpressionStatement[80,101]
          expression: CallExpression[80,100]
            callee: MemberExpression[80,91]
              object: Identifier[80,87] name="console"
              property: Identifier[88,91] name="log"
            arguments: Literal[92,99] value="never" raw="\"never\""
      body[2]: ReturnStatement[103,115]
        argument: Identifier[110,114] name="flag"
  body[1]: ExpressionStatement[118,146]
    expression: CallExpression[118,145]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments[0]: CallExpression[130,136]
        callee: Identifier[130,133] name="run"
        arguments: Literal[134,135] value=1 raw="1"
      arguments[1]: CallExpression[138,144]
        callee: Identifier[138,141] name="run"
        arguments: Literal[142,143] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function run(flag) {
  console.log("start", flag);
  for (var unused, other; 0;) console.log("never");
  return flag;
}
console.log(run(1), run(2));
```

## prints {"mode":"minify"}: code

```
function run(flag){console.log("start",flag);for(var unused,other;0;)console.log("never");return flag}console.log(run(1),run(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(flag){return console.log("start",flag),flag}console.log(run(1),run(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(flag){return console.log("start",flag),flag}console.log(run(1),run(2));
```

## prints {"mode":"copy"}: code

```
function run(flag) {
	console.log("start", flag);
	for (var unused, other; 0; ) console.log("never");
	return flag;
}
console.log(run(1), run(2));

```
