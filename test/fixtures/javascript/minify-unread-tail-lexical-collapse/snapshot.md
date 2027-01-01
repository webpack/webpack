## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[16,21] name[22,23] =[24,25] name[26,27] ,[27,28] name[31,32] =[33,34] name[35,36] ;[36,37] return[39,45] name[46,47] ;[47,48] }[49,50] try[51,54] {[55,56] name[58,59] ([59,60] )[60,61] ;[61,62] }[63,64] catch[65,70] ([71,72] name[72,73] )[73,74] {[75,76] name[78,85] .[85,86] name[86,89] ([89,90] name[90,91] .[91,92] name[92,96] )[96,97] ;[97,98] name[100,107] .[107,108] name[108,132] =[133,134] name[135,136] .[136,137] name[137,144] ;[144,145] }[146,147] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="c"
    body: BlockStatement[13,50]
      body[0]: VariableDeclaration[16,37] kind="const"
        declarations[0]: VariableDeclarator[22,27]
          id: Identifier[22,23] name="a"
          init: Identifier[26,27] name="b"
        declarations[1]: VariableDeclarator[31,36]
          id: Identifier[31,32] name="b"
          init: Identifier[35,36] name="a"
      body[1]: ReturnStatement[39,48]
        argument: Identifier[46,47] name="a"
  body[1]: TryStatement[51,147]
    block: BlockStatement[55,64]
      body: ExpressionStatement[58,62]
        expression: CallExpression[58,61]
          callee: Identifier[58,59] name="c"
    handler: CatchClause[65,147]
      param: Identifier[72,73] name="e"
      body: BlockStatement[75,147]
        body[0]: ExpressionStatement[78,98]
          expression: CallExpression[78,97]
            callee: MemberExpression[78,89]
              object: Identifier[78,85] name="console"
              property: Identifier[86,89] name="log"
            arguments: MemberExpression[90,96]
              object: Identifier[90,91] name="e"
              property: Identifier[92,96] name="name"
        body[1]: ExpressionStatement[100,145]
          expression: AssignmentExpression[100,144] operator="="
            left: MemberExpression[100,132]
              object: Identifier[100,107] name="console"
              property: Identifier[108,132] name="lexicalAliasErrorMessage"
            right: MemberExpression[135,144]
              object: Identifier[135,136] name="e"
              property: Identifier[137,144] name="message"
```

## prints {"mode":"beautify"}: code

```
function c() {
  const a = b, b = a;
  return a;
}
try {
  c();
} catch (e) {
  console.log(e.name);
  console.lexicalAliasErrorMessage = e.message;
}
```

## prints {"mode":"minify"}: code

```
function c(){const a=b,b=a;return a}try{c()}catch(e){console.log(e.name);console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
try{let b=b}catch(e){console.log(e.name),console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","compress":{"toplevel":true,"unused":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
function c(){let a=b,b=a}try{c()}catch(e){console.log(e.name),console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","compress":{"toplevel":true,"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
try{let a=b,b=a}catch(e){console.log(e.name),console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
function c(){let a=b,b=a;return a}try{c()}catch(e){console.log(e.name);console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","compress":{"defaults":false,"toplevel":true,"unused":true,"side_effects":true,"collapse_vars":true,"pure_conversions":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
try{let b=b}catch(e){console.log(e.name);console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"module"}: code

```
try{let a=b,b=a}catch(e){console.log(e.name);console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
function c(){let a=b,b=a;return a}try{c()}catch(e){console.log(e.name),console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
function c(){let e=a,a=e;return e}try{c()}catch(e){console.log(e.name),console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
try{let e=e}catch(e){console.log(e.name),console.lexicalAliasErrorMessage=e.message}
```

## prints {"mode":"copy"}: code

```
function c() {
	const a = b,
		b = a;
	return a;
}
try {
	c();
} catch (e) {
	console.log(e.name);
	console.lexicalAliasErrorMessage = e.message;
}

```
