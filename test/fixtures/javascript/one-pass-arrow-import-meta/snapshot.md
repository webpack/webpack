## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,18] )[18,19] =>[20,22] import[23,29] .[29,30] name[30,34] ;[34,35] export[36,42] const[43,48] name[49,52] =[53,54] name[55,59] ([59,60] string[60,63|61,62]="a" )[63,64] .[64,65] name[65,68] ;[68,69] function[70,78] name[79,83] ([83,84] name[84,88] )[88,89] {[90,91] return[93,99] import[100,106] .[106,107] name[107,111] ;[111,112] }[113,114] export[115,121] const[122,127] name[128,132] =[133,134] name[135,139] ([139,140] string[140,143|141,142]="b" )[143,144] ==/!=/===/!==[145,148] import[149,155] .[155,156] name[156,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,10] name="load"
      init: ArrowFunctionExpression[13,34] expression
        params: Identifier[14,18] name="name"
        body: MetaProperty[23,34]
          meta: Identifier[23,29] name="import"
          property: Identifier[30,34] name="meta"
  body[1]: ExportNamedDeclaration[36,69]
    declaration: VariableDeclaration[43,69] kind="const"
      declarations: VariableDeclarator[49,68]
        id: Identifier[49,52] name="url"
        init: MemberExpression[55,68]
          object: CallExpression[55,64]
            callee: Identifier[55,59] name="load"
            arguments: Literal[60,63] value="a" raw="\"a\""
          property: Identifier[65,68] name="url"
  body[2]: FunctionDeclaration[70,114]
    id: Identifier[79,83] name="meta"
    params: Identifier[84,88] name="name"
    body: BlockStatement[90,114]
      body: ReturnStatement[93,112]
        argument: MetaProperty[100,111]
          meta: Identifier[100,106] name="import"
          property: Identifier[107,111] name="meta"
  body[3]: ExportNamedDeclaration[115,161]
    declaration: VariableDeclaration[122,161] kind="const"
      declarations: VariableDeclarator[128,160]
        id: Identifier[128,132] name="same"
        init: BinaryExpression[135,160] operator="==="
          left: CallExpression[135,144]
            callee: Identifier[135,139] name="meta"
            arguments: Literal[140,143] value="b" raw="\"b\""
          right: MetaProperty[149,160]
            meta: Identifier[149,155] name="import"
            property: Identifier[156,160] name="meta"
```

## prints {"mode":"beautify"}: code

```
const load = (name) => import.meta;
export const url = load("a").url;
function meta(name) {
  return import.meta;
}
export const same = meta("b") === import.meta;
```

## prints {"mode":"minify"}: code

```
const load=name=>import.meta;export const url=load("a").url;function meta(name){return import.meta}export const same=meta("b")===import.meta;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export const url=import.meta.url;export const same=import.meta===import.meta;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
export const url=import.meta.url;export const same=import.meta===import.meta;
```

## prints {"mode":"copy"}: code

```
const load = (name) => import.meta;
export const url = load("a").url;
function meta(name) {
	return import.meta;
}
export const same = meta("b") === import.meta;

```
