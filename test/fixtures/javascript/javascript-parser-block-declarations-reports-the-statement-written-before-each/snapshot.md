## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] }[30,31] debugger[32,40] ;[40,41] export[42,48] {[49,50] name[51,54] }[55,56] ;[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,9] name="num"
      init: Literal[12,13] value=1 raw="1"
  body[1]: FunctionDeclaration[14,31]
    id: Identifier[23,26] name="gap"
    body: BlockStatement[29,31]
  body[2]: DebuggerStatement[32,41]
  body[3]: ExportNamedDeclaration[42,57]
    specifiers: ExportSpecifier[51,54]
      local: Identifier[51,54] name="num"
      exported: Identifier[51,54] name="num"
```

## prints {"mode":"beautify"}: code

```
const num = 1;
function gap() {}
debugger;
export { num };
```

## prints {"mode":"minify"}: code

```
const num=1;function gap(){}debugger;export{num};
```

## prints {"mode":"copy"}: code

```
const num = 1
function gap() {}
debugger;
export { num };
```
