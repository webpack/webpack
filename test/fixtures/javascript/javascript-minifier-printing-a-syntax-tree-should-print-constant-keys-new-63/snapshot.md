## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] var[21,24] name[25,26] =[26,27] name[27,36] ;[36,37] return[37,43] [[43,44] name[44,45] [[45,46] name[46,47] ][47,48] ,[48,49] num[49,50] ][50,51] }[51,52] export[52,58] function[59,67] name[68,69] ([69,70] name[70,71] )[71,72] {[72,73] var[73,76] name[77,78] =[78,79] name[79,88] ;[88,89] return[89,95] name[96,97] ([97,98] name[98,99] )[99,100] }[100,101] export[101,107] const[108,113] name[114,115] =[115,116] +/-[116,117] ([117,118] +/-[118,119] num[119,120] )[120,121] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: ExportNamedDeclaration[0,52]
    declaration: FunctionDeclaration[7,52]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="p"
      body: BlockStatement[20,52]
        body[0]: VariableDeclaration[21,37] kind="var"
          declarations: VariableDeclarator[25,36]
            id: Identifier[25,26] name="b"
            init: Identifier[27,36] name="undefined"
        body[1]: ReturnStatement[37,51]
          argument: ArrayExpression[43,51]
            elements[0]: MemberExpression[44,48] computed
              object: Identifier[44,45] name="b"
              property: Identifier[46,47] name="p"
            elements[1]: Literal[49,50] value=1 raw="1"
  body[1]: ExportNamedDeclaration[52,101]
    declaration: FunctionDeclaration[59,101]
      id: Identifier[68,69] name="g"
      params: Identifier[70,71] name="p"
      body: BlockStatement[72,101]
        body[0]: VariableDeclaration[73,89] kind="var"
          declarations: VariableDeclarator[77,88]
            id: Identifier[77,78] name="b"
            init: Identifier[79,88] name="undefined"
        body[1]: ReturnStatement[89,100]
          argument: CallExpression[96,100]
            callee: Identifier[96,97] name="b"
            arguments: Identifier[98,99] name="p"
  body[2]: ExportNamedDeclaration[101,121]
    declaration: VariableDeclaration[108,121] kind="const"
      declarations: VariableDeclarator[114,121]
        id: Identifier[114,115] name="h"
        init: UnaryExpression[116,121] prefix operator="+"
          argument: UnaryExpression[118,120] prefix operator="-"
            argument: Literal[119,120] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export function f(p) {
  var b = undefined;
  return [b[p], 1];
}
export function g(p) {
  var b = undefined;
  return b(p);
}
export const h = + -0;
```

## prints {"mode":"minify"}: code

```
export function f(p){var b=undefined;return[b[p],1]}export function g(p){var b=undefined;return b(p)}export const h=+-0;
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(n){return[(void 0)[n],1]}export function g(n){return(void 0)(n)}export const h=-0;
```

## prints {"mode":"copy"}: code

```
export function f(p){var b=undefined;return[b[p],1]}export function g(p){var b=undefined;return b(p)}export const h=+(-0)
```
