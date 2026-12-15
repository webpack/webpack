## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,15] .[15,16] name[16,19] ([19,20] string[20,26|21,25]="PASS" )[26,27] )[27,28] {[29,30] }[30,31] function[32,40] name[41,49] ([49,50] )[50,51] {[52,53] switch[55,61] ([62,63] string[63,75|64,74]="use strict" )[75,76] {[77,78] }[78,79] return[81,87] this[88,92] ;[92,93] }[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,116] ([116,117] )[117,118] ==/!=/===/!==[119,122] name[123,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: SwitchStatement[0,31]
    discriminant: CallExpression[8,27]
      callee: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
      arguments: Literal[20,26] value="PASS" raw="\"PASS\""
  body[1]: FunctionDeclaration[32,95]
    id: Identifier[41,49] name="receiver"
    body: BlockStatement[52,95]
      body[0]: SwitchStatement[55,79]
        discriminant: Literal[63,75] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[81,93]
        argument: ThisExpression[88,92]
  body[2]: ExpressionStatement[96,134]
    expression: CallExpression[96,133]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: BinaryExpression[108,132] operator="==="
        left: CallExpression[108,118]
          callee: Identifier[108,116] name="receiver"
        right: Identifier[123,132] name="undefined"
```

## prints {"mode":"beautify"}: code

```
switch (console.log("PASS")) {}
function receiver() {
  switch ("use strict") {}
  return this;
}
console.log(receiver() === undefined);
```

## prints {"mode":"minify"}: code

```
switch(console.log("PASS")){}function receiver(){switch("use strict"){}return this}console.log(receiver()===undefined);
```

## prints {"mode":"minify","compress":{"defaults":false,"deadCode":false,"switches":true},"mangle":false}: code

```
console.log("PASS");function receiver(){("use strict");return this}console.log(receiver()===void 0);
```

## prints {"mode":"minify","compress":{"defaults":false,"deadCode":false,"switches":false},"mangle":false}: code

```
switch(console.log("PASS")){}function receiver(){switch("use strict"){}return this}console.log(receiver()===void 0);
```

## prints {"mode":"copy"}: code

```
switch (console.log("PASS")) {}
function receiver() {
	switch ("use strict") {}
	return this;
}
console.log(receiver() === undefined);

```
