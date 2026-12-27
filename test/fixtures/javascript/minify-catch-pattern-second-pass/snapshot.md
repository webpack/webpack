## tokenizes: tokens

```
try[0,3] {[4,5] throw[7,12] {[13,14] name[15,19] :[19,20] string[21,24|22,23]="n" }[25,26] ;[26,27] }[28,29] catch[30,35] ([36,37] {[37,38] name[39,43] :[43,44] name[45,46] ,[46,47] name[48,55] :[55,56] name[57,58] =[59,60] string[61,67|62,66]="none" }[68,69] )[69,70] {[71,72] name[74,81] .[81,82] name[82,85] ([85,86] name[86,87] ,[87,88] name[89,90] )[90,91] ;[91,92] }[93,94] class[95,100] name[101,102] {[103,104] }[104,105] name[106,113] .[113,114] name[114,117] ([117,118] ([118,119] name[119,120] ,[120,121] string[122,127|123,126]="end" )[127,128] )[128,129] ;[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: TryStatement[0,94]
    block: BlockStatement[4,29]
      body: ThrowStatement[7,27]
        argument: ObjectExpression[13,26]
          properties: Property[15,24] kind="init"
            key: Identifier[15,19] name="name"
            value: Literal[21,24] value="n" raw="\"n\""
    handler: CatchClause[30,94]
      param: ObjectPattern[37,69]
        properties[0]: Property[39,46] kind="init"
          key: Identifier[39,43] name="name"
          value: Identifier[45,46] name="c"
        properties[1]: Property[48,67] kind="init"
          key: Identifier[48,55] name="message"
          value: AssignmentPattern[57,67]
            left: Identifier[57,58] name="a"
            right: Literal[61,67] value="none" raw="\"none\""
      body: BlockStatement[71,94]
        body: ExpressionStatement[74,92]
          expression: CallExpression[74,91]
            callee: MemberExpression[74,85]
              object: Identifier[74,81] name="console"
              property: Identifier[82,85] name="log"
            arguments[0]: Identifier[86,87] name="c"
            arguments[1]: Identifier[89,90] name="a"
  body[1]: ClassDeclaration[95,105]
    id: Identifier[101,102] name="a"
    body: ClassBody[103,105]
  body[2]: ExpressionStatement[106,130]
    expression: CallExpression[106,129]
      callee: MemberExpression[106,117]
        object: Identifier[106,113] name="console"
        property: Identifier[114,117] name="log"
      arguments: SequenceExpression[119,127]
        expressions[0]: Identifier[119,120] name="a"
        expressions[1]: Literal[122,127] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
try {
  throw { name: "n" };
} catch ({ name: c, message: a = "none" }) {
  console.log(c, a);
}
class a {}
console.log((a, "end"));
```

## prints {"mode":"minify"}: code

```
try{throw{name:"n"}}catch({name:c,message:a="none"}){console.log(c,a)}class a{}console.log((a,"end"));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true,"module":true}: code

```
try{throw{name:"n"}}catch({name:e,message:a="none"}){console.log(e,a)}class a{}console.log("end");
```

## prints {"mode":"copy"}: code

```
try {
	throw { name: "n" };
} catch ({ name: c, message: a = "none" }) {
	console.log(c, a);
}
class a {}
console.log((a, "end"));

```
