## tokenizes: tokens

```
var[0,3] name[4,8] ;[8,9] name[10,14] =[15,16] num[17,18] ;[18,19] name[20,24] =[25,26] num[27,28] ;[28,29] name[30,37] .[37,38] name[38,41] ([41,42] string[42,48|43,47]="slot" ,[48,49] name[50,54] )[54,55] ;[55,56] var[57,60] name[61,66] =[67,68] num[69,70] ;[70,71] name[72,77] =[78,79] num[80,81] ;[81,82] for[83,86] ([87,88] name[88,93] =[94,95] num[96,97] ;[97,98] ;[99,100] )[101,102] {[103,104] name[106,113] .[113,114] name[114,117] ([117,118] string[118,124|119,123]="loop" ,[124,125] name[126,131] )[131,132] ;[132,133] break[135,140] ;[140,141] }[142,143] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="slot"
  body[1]: ExpressionStatement[10,19]
    expression: AssignmentExpression[10,18] operator="="
      left: Identifier[10,14] name="slot"
      right: Literal[17,18] value=1 raw="1"
  body[2]: ExpressionStatement[20,29]
    expression: AssignmentExpression[20,28] operator="="
      left: Identifier[20,24] name="slot"
      right: Literal[27,28] value=2 raw="2"
  body[3]: ExpressionStatement[30,56]
    expression: CallExpression[30,55]
      callee: MemberExpression[30,41]
        object: Identifier[30,37] name="console"
        property: Identifier[38,41] name="log"
      arguments[0]: Literal[42,48] value="slot" raw="\"slot\""
      arguments[1]: Identifier[50,54] name="slot"
  body[4]: VariableDeclaration[57,71] kind="var"
    declarations: VariableDeclarator[61,70]
      id: Identifier[61,66] name="count"
      init: Literal[69,70] value=0 raw="0"
  body[5]: ExpressionStatement[72,82]
    expression: AssignmentExpression[72,81] operator="="
      left: Identifier[72,77] name="count"
      right: Literal[80,81] value=1 raw="1"
  body[6]: ForStatement[83,143]
    init: AssignmentExpression[88,97] operator="="
      left: Identifier[88,93] name="count"
      right: Literal[96,97] value=2 raw="2"
    body: BlockStatement[103,143]
      body[0]: ExpressionStatement[106,133]
        expression: CallExpression[106,132]
          callee: MemberExpression[106,117]
            object: Identifier[106,113] name="console"
            property: Identifier[114,117] name="log"
          arguments[0]: Literal[118,124] value="loop" raw="\"loop\""
          arguments[1]: Identifier[126,131] name="count"
      body[1]: BreakStatement[135,141]
```

## prints {"mode":"beautify"}: code

```
var slot;
slot = 1;
slot = 2;
console.log("slot", slot);
var count = 0;
count = 1;
for (count = 2; ;) {
  console.log("loop", count);
  break;
}
```

## prints {"mode":"minify"}: code

```
var slot;slot=1;slot=2;console.log("slot",slot);var count=0;count=1;for(count=2;;){console.log("loop",count);break}
```

## prints {"mode":"minify","compress":{"toplevel":false,"topRetain":"zz"},"mangle":false}: code

```
var slot=1;slot=2,console.log("slot",slot);var count=0;for(count=1,count=2;;){console.log("loop",count);break}
```

## prints {"mode":"minify","compress":{"topRetain":"slot"},"mangle":false}: code

```
var slot=1;slot=2,console.log("slot",slot);var count=1;for(count=2;;){console.log("loop",count);break}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var slot=1;slot=2,console.log("slot",slot);var count=0;for(count=1,count=2;;){console.log("loop",count);break}
```

## prints {"mode":"copy"}: code

```
var slot;
slot = 1;
slot = 2;
console.log("slot", slot);
var count = 0;
count = 1;
for (count = 2; ; ) {
	console.log("loop", count);
	break;
}

```
