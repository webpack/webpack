## tokenizes: tokens

```
name[0,3] name[4,16] ;[16,17] export[18,24] name[25,28] name[29,34] ;[34,35] export[36,42] function[43,51] name[52,57] ([57,58] )[58,59] {[60,61] name[62,67] =[68,69] name[70,82] ;[82,83] }[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,16] name="undefinedVar"
  body[1]: ExportNamedDeclaration[18,35]
    declaration: VariableDeclaration[25,35] kind="let"
      declarations: VariableDeclarator[29,34]
        id: Identifier[29,34] name="value"
  body[2]: ExportNamedDeclaration[36,85]
    declaration: FunctionDeclaration[43,85]
      id: Identifier[52,57] name="reset"
      body: BlockStatement[60,85]
        body: ExpressionStatement[62,83]
          expression: AssignmentExpression[62,82] operator="="
            left: Identifier[62,67] name="value"
            right: Identifier[70,82] name="undefinedVar"
```

## prints {"mode":"beautify"}: code

```
let undefinedVar;
export let value;
export function reset() {
  value = undefinedVar;
}
```

## prints {"mode":"minify"}: code

```
let undefinedVar;export let value;export function reset(){value=undefinedVar}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
let e;export let value;export function reset(){value=e}
```

## prints {"mode":"copy"}: code

```
let undefinedVar; export let value; export function reset() { value = undefinedVar; }

```
