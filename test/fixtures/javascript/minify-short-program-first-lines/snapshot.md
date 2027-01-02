## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,98|22,98|20,22]// comment[99,123|101,123|99,101]// for[124,127] ([128,129] name[129,132] name[133,137] =[138,139] name[140,150] ;[150,151] name[152,156] ==/!=/===/!==[157,160] null[161,165] ;[165,166] name[167,171] =[172,173] name[174,180] .[180,181] name[181,195] ([195,196] name[196,200] )[200,201] )[201,202] {[203,204] if[206,208] ([209,210] name[210,214] ==/!=/===/!==[215,218] name[219,228] )[228,229] break[230,235] ;[235,236] name[238,245] .[245,246] name[246,249] ([249,250] name[250,254] ==/!=/===/!==[255,258] name[259,269] )[269,270] ;[270,271] }[272,273] end=274
```

## parses: tree

```
Program[0,274] sourceType="module"
  body: ForStatement[124,273]
    init: VariableDeclaration[129,150] kind="let"
      declarations: VariableDeclarator[133,150]
        id: Identifier[133,137] name="name"
        init: Identifier[140,150] name="globalThis"
    test: BinaryExpression[152,165] operator="!=="
      left: Identifier[152,156] name="name"
      right: Literal[161,165] raw="null"
    update: AssignmentExpression[167,201] operator="="
      left: Identifier[167,171] name="name"
      right: CallExpression[174,201]
        callee: MemberExpression[174,195]
          object: Identifier[174,180] name="Object"
          property: Identifier[181,195] name="getPrototypeOf"
        arguments: Identifier[196,200] name="name"
    body: BlockStatement[203,273]
      body[0]: IfStatement[206,236]
        test: BinaryExpression[210,228] operator="==="
          left: Identifier[210,214] name="name"
          right: Identifier[219,228] name="undefined"
        consequent: BreakStatement[230,236]
      body[1]: ExpressionStatement[238,271]
        expression: CallExpression[238,270]
          callee: MemberExpression[238,249]
            object: Identifier[238,245] name="console"
            property: Identifier[246,249] name="log"
          arguments: BinaryExpression[250,269] operator="==="
            left: Identifier[250,254] name="name"
            right: Identifier[259,269] name="globalThis"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
for (let name = globalThis; name !== null; name = Object.getPrototypeOf(name)) {
  if (name === undefined) break;
  console.log(name === globalThis);
}
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
for(let name=globalThis;name!==null;name=Object.getPrototypeOf(name)){if(name===undefined)break;console.log(name===globalThis)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
#!/usr/bin/env node
for(let e=globalThis;e!=null;e=Object.getPrototypeOf(e))console.log(e===globalThis);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"preamble":"/* first */"}}: code

```
#!/usr/bin/env node
/* first */
for(let e=globalThis;e!=null;e=Object.getPrototypeOf(e))console.log(e===globalThis);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"shebang":false}}: code

```
for(let e=globalThis;e!=null;e=Object.getPrototypeOf(e))console.log(e===globalThis);
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
// The `#!` line and the preamble print once, however often a short program is
// printed to settle it.
for (let name = globalThis; name !== null; name = Object.getPrototypeOf(name)) {
	if (name === undefined) break;
	console.log(name === globalThis);
}

```
