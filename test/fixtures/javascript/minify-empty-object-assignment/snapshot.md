## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] =[4,5] ([6,7] name[7,14] .[14,15] name[15,18] ([18,19] string[19,27|20,26]="effect" )[27,28] ,[28,29] {[30,31] }[31,32] )[32,33] )[33,34] ;[34,35] for[37,40] ([41,42] const[42,47] name[48,53] name[54,56] [[57,58] null[58,62] ,[62,63] name[64,73] ][73,74] )[74,75] {[76,77] try[79,82] {[83,84] ([87,88] {[88,89] }[89,90] =[91,92] ([93,94] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] )[111,112] ,[112,113] name[114,119] )[119,120] )[120,121] ;[121,122] name[125,132] .[132,133] name[133,136] ([136,137] string[137,149|138,148]="unexpected" )[149,150] ;[150,151] }[153,154] catch[155,160] ([161,162] name[162,167] )[167,168] {[169,170] name[173,180] .[180,181] name[181,184] ([184,185] name[185,190] .[190,191] name[191,195] )[195,196] ;[196,197] }[199,200] }[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: ExpressionStatement[0,35]
    expression: AssignmentExpression[1,33] operator="="
      left: ObjectPattern[1,3]
      right: SequenceExpression[7,32]
        expressions[0]: CallExpression[7,28]
          callee: MemberExpression[7,18]
            object: Identifier[7,14] name="console"
            property: Identifier[15,18] name="log"
          arguments: Literal[19,27] value="effect" raw="\"effect\""
        expressions[1]: ObjectExpression[30,32]
  body[1]: ForOfStatement[37,202]
    left: VariableDeclaration[42,53] kind="const"
      declarations: VariableDeclarator[48,53]
        id: Identifier[48,53] name="value"
    right: ArrayExpression[57,74]
      elements[0]: Literal[58,62] raw="null"
      elements[1]: Identifier[64,73] name="undefined"
    body: BlockStatement[76,202]
      body: TryStatement[79,200]
        block: BlockStatement[83,154]
          body[0]: ExpressionStatement[87,122]
            expression: AssignmentExpression[88,120] operator="="
              left: ObjectPattern[88,90]
              right: SequenceExpression[94,119]
                expressions[0]: CallExpression[94,112]
                  callee: MemberExpression[94,105]
                    object: Identifier[94,101] name="console"
                    property: Identifier[102,105] name="log"
                  arguments: Identifier[106,111] name="value"
                expressions[1]: Identifier[114,119] name="value"
          body[1]: ExpressionStatement[125,151]
            expression: CallExpression[125,150]
              callee: MemberExpression[125,136]
                object: Identifier[125,132] name="console"
                property: Identifier[133,136] name="log"
              arguments: Literal[137,149] value="unexpected" raw="\"unexpected\""
        handler: CatchClause[155,200]
          param: Identifier[162,167] name="error"
          body: BlockStatement[169,200]
            body: ExpressionStatement[173,197]
              expression: CallExpression[173,196]
                callee: MemberExpression[173,184]
                  object: Identifier[173,180] name="console"
                  property: Identifier[181,184] name="log"
                arguments: MemberExpression[185,195]
                  object: Identifier[185,190] name="error"
                  property: Identifier[191,195] name="name"
```

## prints {"mode":"beautify"}: code

```
({} = (console.log("effect"), {}));

for (const value of [null, undefined]) {
  try {
    ({} = (console.log(value), value));
    console.log("unexpected");
  } catch (error) {
    console.log(error.name);
  }
}
```

## prints {"mode":"minify"}: code

```
({}=(console.log("effect"),{}));for(const value of[null,undefined]){try{({}=(console.log(value),value));console.log("unexpected")}catch(error){console.log(error.name)}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("effect");for(let value of[null,void 0])try{({}=(console.log(value),value)),console.log("unexpected")}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
({} = (console.log("effect"), {}));

for (const value of [null, undefined]) {
	try {
		({} = (console.log(value), value));
		console.log("unexpected");
	} catch (error) {
		console.log(error.name);
	}
}

```
