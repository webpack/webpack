## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,24] .[24,25] name[25,28] ;[28,29] function[30,38] name[39,43] ([43,44] )[44,45] {[46,47] return[49,55] name[56,61] ;[61,62] }[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,87] ,[87,88] name[89,99] .[99,100] name[100,103] )[103,104] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="const"
    declarations: VariableDeclarator[6,28]
      id: Identifier[6,11] name="cache"
      init: MemberExpression[14,28]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,28] name="key"
  body[1]: FunctionDeclaration[30,64]
    id: Identifier[39,43] name="read"
    body: BlockStatement[46,64]
      body: ReturnStatement[49,62]
        argument: Identifier[56,61] name="cache"
  body[2]: ExpressionStatement[65,105]
    expression: CallExpression[65,104]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="Reflect"
        property: Identifier[73,76] name="get"
      arguments[0]: Identifier[77,87] name="globalThis"
      arguments[1]: MemberExpression[89,103]
        object: Identifier[89,99] name="globalThis"
        property: Identifier[100,103] name="key"
```

## prints {"mode":"beautify"}: code

```
const cache = globalThis.key;
function read() {
  return cache;
}
Reflect.get(globalThis, globalThis.key);
```

## prints {"mode":"minify"}: code

```
const cache=globalThis.key;function read(){return cache}Reflect.get(globalThis,globalThis.key);
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":true}: code

```
const e=globalThis.key;function c(){return e}Reflect.get(globalThis,globalThis.key);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"toplevel":true}}: code

```
const cache=globalThis.key;function read(){return cache}Reflect.get(globalThis,globalThis.key);
```

## prints {"mode":"copy"}: code

```
const cache = globalThis.key;
function read() {
	return cache;
}
Reflect.get(globalThis, globalThis.key);

```
