## tokenizes: tokens

```
export[0,6] var[7,10] name[11,19] =[20,21] num[22,23] ;[23,24] export[25,31] function[32,40] name[41,57] ([57,58] )[58,59] {[60,61] }[61,62] var[63,66] name[67,72] =[73,74] num[75,76] ;[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ExportNamedDeclaration[0,24]
    declaration: VariableDeclaration[7,24] kind="var"
      declarations: VariableDeclarator[11,23]
        id: Identifier[11,19] name="exported"
        init: Literal[22,23] value=1 raw="1"
  body[1]: ExportNamedDeclaration[25,62]
    declaration: FunctionDeclaration[32,62]
      id: Identifier[41,57] name="exportedFunction"
      body: BlockStatement[60,62]
  body[2]: VariableDeclaration[63,77] kind="var"
    declarations: VariableDeclarator[67,76]
      id: Identifier[67,72] name="plain"
      init: Literal[75,76] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export var exported = 1;
export function exportedFunction() {}
var plain = 1;
```

## prints {"mode":"minify"}: code

```
export var exported=1;export function exportedFunction(){}var plain=1;
```

## prints {"mode":"copy"}: code

```
export var exported = 1; export function exportedFunction() {} var plain = 1;
```
