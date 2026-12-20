## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[21,22] }[22,23] export[24,30] function[31,39] name[40,44] ([44,45] )[45,46] {[47,48] return[50,56] name[57,58] .[58,59] name[59,65] ;[65,66] }[67,68] function[69,77] name[78,83] ([83,84] name[84,85] ,[85,86] name[87,88] )[88,89] {[90,91] }[91,92] export[93,99] const[100,105] name[106,117] =[118,119] name[120,125] .[125,126] name[126,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: ExportNamedDeclaration[0,23]
    declaration: FunctionDeclaration[7,23]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="a"
      body: BlockStatement[21,23]
  body[1]: ExportNamedDeclaration[24,68]
    declaration: FunctionDeclaration[31,68]
      id: Identifier[40,44] name="read"
      body: BlockStatement[47,68]
        body: ReturnStatement[50,66]
          argument: MemberExpression[57,65]
            object: Identifier[57,58] name="f"
            property: Identifier[59,65] name="length"
  body[2]: FunctionDeclaration[69,92]
    id: Identifier[78,83] name="local"
    params[0]: Identifier[84,85] name="a"
    params[1]: Identifier[87,88] name="b"
    body: BlockStatement[90,92]
  body[3]: ExportNamedDeclaration[93,133]
    declaration: VariableDeclaration[100,133] kind="const"
      declarations: VariableDeclarator[106,132]
        id: Identifier[106,117] name="localLength"
        init: MemberExpression[120,132]
          object: Identifier[120,125] name="local"
          property: Identifier[126,132] name="length"
```

## prints {"mode":"beautify"}: code

```
export function f(a) {}
export function read() {
  return f.length;
}
function local(a, b) {}
export const localLength = local.length;
```

## prints {"mode":"minify"}: code

```
export function f(a){}export function read(){return f.length}function local(a,b){}export const localLength=local.length;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function f(a){}export function read(){return f.length}export const localLength=2;
```

## prints {"mode":"copy"}: code

```
export function f(a) {}
export function read() {
	return f.length;
}
function local(a, b) {}
export const localLength = local.length;

```
