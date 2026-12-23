## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,24] .[24,25] name[25,28] ;[28,29] export[30,36] function[37,45] name[46,50] ([50,51] )[51,52] {[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,94] ,[94,95] name[96,106] .[106,107] name[107,110] )[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="const"
    declarations: VariableDeclarator[6,28]
      id: Identifier[6,11] name="cache"
      init: MemberExpression[14,28]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,28] name="key"
  body[1]: ExportNamedDeclaration[30,71]
    declaration: FunctionDeclaration[37,71]
      id: Identifier[46,50] name="read"
      body: BlockStatement[53,71]
        body: ReturnStatement[56,69]
          argument: Identifier[63,68] name="cache"
  body[2]: ExpressionStatement[72,112]
    expression: CallExpression[72,111]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="Reflect"
        property: Identifier[80,83] name="get"
      arguments[0]: Identifier[84,94] name="globalThis"
      arguments[1]: MemberExpression[96,110]
        object: Identifier[96,106] name="globalThis"
        property: Identifier[107,110] name="key"
```

## prints {"mode":"beautify"}: code

```
const cache = globalThis.key;
export function read() {
  return cache;
}
Reflect.get(globalThis, globalThis.key);
```

## prints {"mode":"minify"}: code

```
const cache=globalThis.key;export function read(){return cache}Reflect.get(globalThis,globalThis.key);
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":true}: code

```
const e=globalThis.key;export function read(){return e}Reflect.get(globalThis,globalThis.key);
```

## prints {"mode":"copy"}: code

```
const cache = globalThis.key;
export function read() {
	return cache;
}
Reflect.get(globalThis, globalThis.key);

```
