## tokenizes: tokens

```
export[0,6] const[7,12] name[13,17] =[18,19] string[20,29|21,28]="staging" ;[29,30] const[31,36] name[37,44] =[45,46] ([47,48] )[48,49] =>[50,52] ([53,54] name[54,58] ==/!=/===/!==[59,62] string[63,75|64,74]="production" ?[76,77] string[78,84|79,83]="prod" :[85,86] string[87,94|88,93]="other" )[94,95] ;[95,96] export[97,103] const[104,109] name[110,118] =[119,120] name[121,128] ([128,129] )[129,130] ;[130,131] export[132,138] function[139,147] name[148,152] ([152,153] )[153,154] {[155,156] return[158,164] name[165,169] +/-[170,171] string[172,175|173,174]="!" ;[175,176] }[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body[0]: ExportNamedDeclaration[0,30]
    declaration: VariableDeclaration[7,30] kind="const"
      declarations: VariableDeclarator[13,29]
        id: Identifier[13,17] name="mode"
        init: Literal[20,29] value="staging" raw="\"staging\""
  body[1]: VariableDeclaration[31,96] kind="const"
    declarations: VariableDeclarator[37,95]
      id: Identifier[37,44] name="resolve"
      init: ArrowFunctionExpression[47,95] expression
        body: ConditionalExpression[54,94]
          test: BinaryExpression[54,75] operator="==="
            left: Identifier[54,58] name="mode"
            right: Literal[63,75] value="production" raw="\"production\""
          consequent: Literal[78,84] value="prod" raw="\"prod\""
          alternate: Literal[87,94] value="other" raw="\"other\""
  body[2]: ExportNamedDeclaration[97,131]
    declaration: VariableDeclaration[104,131] kind="const"
      declarations: VariableDeclarator[110,130]
        id: Identifier[110,118] name="resolved"
        init: CallExpression[121,130]
          callee: Identifier[121,128] name="resolve"
  body[3]: ExportNamedDeclaration[132,178]
    declaration: FunctionDeclaration[139,178]
      id: Identifier[148,152] name="late"
      body: BlockStatement[155,178]
        body: ReturnStatement[158,176]
          argument: BinaryExpression[165,175] operator="+"
            left: Identifier[165,169] name="mode"
            right: Literal[172,175] value="!" raw="\"!\""
```

## prints {"mode":"beautify"}: code

```
export const mode = "staging";
const resolve = () => mode === "production" ? "prod" : "other";
export const resolved = resolve();
export function late() {
  return mode + "!";
}
```

## prints {"mode":"minify"}: code

```
export const mode="staging";const resolve=()=>mode==="production"?"prod":"other";export const resolved=resolve();export function late(){return mode+"!"}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export const mode=`staging`;export const resolved=`other`;export function late(){return mode+`!`}
```

## prints {"mode":"copy"}: code

```
export const mode = "staging";
const resolve = () => (mode === "production" ? "prod" : "other");
export const resolved = resolve();
export function late() {
	return mode + "!";
}

```
