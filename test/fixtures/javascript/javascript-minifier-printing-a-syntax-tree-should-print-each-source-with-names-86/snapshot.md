## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] ;[21,22] export[23,29] const[30,35] name[36,37] =[38,39] ([40,41] name[41,42] ,[42,43] name[44,45] )[45,46] ,[46,47] name[48,49] =[50,51] num[52,53] ;[53,54] export[55,61] function[62,70] name[71,72] ([72,73] )[73,74] {[75,76] }[76,77] export[78,84] class[85,90] name[91,92] {[93,94] }[94,95] export[96,102] name[103,106] name[107,108] ;[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,22]
    declaration: SequenceExpression[16,20]
      expressions[0]: Identifier[16,17] name="a"
      expressions[1]: Identifier[19,20] name="b"
  body[1]: ExportNamedDeclaration[23,54]
    declaration: VariableDeclaration[30,54] kind="const"
      declarations[0]: VariableDeclarator[36,46]
        id: Identifier[36,37] name="x"
        init: SequenceExpression[41,45]
          expressions[0]: Identifier[41,42] name="a"
          expressions[1]: Identifier[44,45] name="b"
      declarations[1]: VariableDeclarator[48,53]
        id: Identifier[48,49] name="y"
        init: Literal[52,53] value=1 raw="1"
  body[2]: ExportNamedDeclaration[55,77]
    declaration: FunctionDeclaration[62,77]
      id: Identifier[71,72] name="f"
      body: BlockStatement[75,77]
  body[3]: ExportNamedDeclaration[78,95]
    declaration: ClassDeclaration[85,95]
      id: Identifier[91,92] name="C"
      body: ClassBody[93,95]
  body[4]: ExportNamedDeclaration[96,109]
    declaration: VariableDeclaration[103,109] kind="let"
      declarations: VariableDeclarator[107,108]
        id: Identifier[107,108] name="z"
```

## prints {"mode":"beautify"}: code

```
export default (a, b);
export const x = (a, b), y = 1;
export function f() {}
export class C {}
export let z;
```

## prints {"mode":"minify"}: code

```
export default(a,b);export const x=(a,b),y=1;export function f(){}export class C{}export let z;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default(a,b)
export const x=(a,b),y=1
export function f(){}export class C{}export let z

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default(a,b);export const x=(a,b),y=1;export function f(){}export class C{}export let z;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default(a,b);export const x=(a,b),y=1;export function f(){}export class C{}export let z;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default(a,b);export const x=(a,b),y=1;export function f(){}export class C{}export let z;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default(a,b);export const x=(a,b),y=1;export function f(){}export class C{}export let z;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default(a,b);export const x=(a,b),y=1;export function f(){}export class C{}export let z;
```

## prints {"mode":"copy"}: code

```
export default (a, b); export const x = (a, b), y = 1; export function f() {} export class C {} export let z;
```
