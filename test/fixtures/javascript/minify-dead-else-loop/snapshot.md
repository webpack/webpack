## tokenizes: tokens

```
if[0,2] ([3,4] ([4,5] ([5,6] ([6,7] )[7,8] =>[9,11] name[12,19] .[19,20] name[20,23] ([23,24] string[24,32|25,31]="effect" )[32,33] )[33,34] ([34,35] )[35,36] ,[36,37] true[38,42] )[42,43] )[43,44] {[45,46] }[47,48] else[49,53] {[54,55] var[57,60] name[61,62] =[63,64] num[65,66] ;[66,67] for[69,72] ([73,74] var[74,77] name[78,79] ;[79,80] name[81,94] &&[95,97] true[98,102] ;[102,103] name[104,117] &&[118,120] true[121,125] )[125,126] var[127,130] name[131,132] ;[132,133] }[134,135] name[136,143] .[143,144] name[144,147] ([147,148] name[148,149] ,[149,150] name[151,152] )[152,153] ;[153,154] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: IfStatement[0,135]
    test: SequenceExpression[5,42]
      expressions[0]: CallExpression[5,36]
        callee: ArrowFunctionExpression[6,33] expression
          body: CallExpression[12,33]
            callee: MemberExpression[12,23]
              object: Identifier[12,19] name="console"
              property: Identifier[20,23] name="log"
            arguments: Literal[24,32] value="effect" raw="\"effect\""
      expressions[1]: Literal[38,42] value=true raw="true"
    consequent: BlockStatement[45,48]
    alternate: BlockStatement[54,135]
      body[0]: VariableDeclaration[57,67] kind="var"
        declarations: VariableDeclarator[61,66]
          id: Identifier[61,62] name="c"
          init: Literal[65,66] value=1 raw="1"
      body[1]: ForStatement[69,133]
        init: VariableDeclaration[74,79] kind="var"
          declarations: VariableDeclarator[78,79]
            id: Identifier[78,79] name="c"
        test: LogicalExpression[81,102] operator="&&"
          left: Identifier[81,94] name="unknownGlobal"
          right: Literal[98,102] value=true raw="true"
        update: LogicalExpression[104,125] operator="&&"
          left: Identifier[104,117] name="unknownGlobal"
          right: Literal[121,125] value=true raw="true"
        body: VariableDeclaration[127,133] kind="var"
          declarations: VariableDeclarator[131,132]
            id: Identifier[131,132] name="d"
  body[1]: ExpressionStatement[136,154]
    expression: CallExpression[136,153]
      callee: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
      arguments[0]: Identifier[148,149] name="c"
      arguments[1]: Identifier[151,152] name="d"
```

## prints {"mode":"beautify"}: code

```
if ((() => console.log("effect"))(), true) {} else {
  var c = 1;
  for (var c; unknownGlobal && true; unknownGlobal && true) var d;
}
console.log(c, d);
```

## prints {"mode":"minify"}: code

```
if((()=>console.log("effect"))(),true){}else{var c=1;for(var c;unknownGlobal&&true;unknownGlobal&&true)var d}console.log(c,d);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
if(console.log(`effect`),0)var c,c,d;console.log(c,d);
```

## prints {"mode":"copy"}: code

```
if (((() => console.log("effect"))(), true)) {
} else {
	var c = 1;
	for (var c; unknownGlobal && true; unknownGlobal && true) var d;
}
console.log(c, d);

```
